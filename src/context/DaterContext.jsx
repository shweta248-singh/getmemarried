import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ASSIGNED_GUARDIAN_TEMPLATE,
  INITIAL_CONVERSATIONS,
  INITIAL_ENGAGEMENT_REQUESTS,
  INITIAL_MATCHES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PREFERENCES,
  INITIAL_RECEIVED_LIKES,
  INITIAL_RECENT_ACTIVITY,
  INITIAL_SENT_LIKES,
  INITIAL_SETTINGS,
  INITIAL_USER_PHOTOS,
  INITIAL_USER_PROFILE,
  SAMPLE_CANDIDATES,
  calculateProfileCompletion,
} from '../data/daterMockData';
import { mockChangePassword } from '../services/mockAuthService';
import {
  SHARED_WORKFLOW_EVENT,
  loadSharedWorkflowState,
  publishComplaintToAdminQueue,
  syncDaterEngagementActivated,
} from '../services/sharedDemoWorkflow';
import { useAuth } from './AuthContext';

const DaterContext = createContext(null);
export const DATER_STORAGE_PREFIX = 'gmm_front_dater_v1_';

function getStorageKey(email) {
  const safe = String(email || 'guest').trim().toLowerCase();
  return `${DATER_STORAGE_PREFIX}${safe}`;
}

function buildInitialProfileForUser(user) {
  if (!user) return INITIAL_USER_PROFILE;
  const isDefaultDemo =
    String(user.email || '').toLowerCase() === INITIAL_USER_PROFILE.email.toLowerCase();

  if (isDefaultDemo) {
    return {
      ...INITIAL_USER_PROFILE,
      lifestyle: INITIAL_USER_PROFILE.lifestyle || {
        diet: 'Flexible',
        smoking: 'Non-Smoker',
        drinking: 'No / Social',
        familyValues: 'Balanced Modern & Traditional',
      },
    };
  }

  return {
    ...INITIAL_USER_PROFILE,
    id: user.id || `dater-${Date.now()}`,
    firstName: user.firstName || 'New',
    lastName: user.lastName || 'Member',
    email: user.email || '',
    phone: user.phone || '',
    dob: user.dob || '1997-04-14',
    gender: user.gender || 'Woman',
    country: user.country || user.onboardingProfile?.country || 'India',
    state: user.state || user.onboardingProfile?.state || '',
    city: user.city || user.onboardingProfile?.city || '',
    religion: user.religion || user.onboardingProfile?.religion || '',
    denomination: user.denomination || user.onboardingProfile?.denomination || '',
    ethnicity: user.ethnicity || user.onboardingProfile?.ethnicity || '',
    maritalStatus:
      user.maritalStatus || user.onboardingProfile?.maritalStatus || 'Never Married',
    childrenCount: user.childrenCount ?? user.onboardingProfile?.childrenCount ?? '0',
    marriageIntention:
      user.marriageIntention ||
      user.onboardingProfile?.marriageIntention ||
      'Within 6–12 Months',
    lifestyle: {
      diet: 'Flexible',
      smoking: 'Non-Smoker',
      drinking: 'No / Social',
      familyValues: 'Balanced Modern & Traditional',
    },
    profileViews: 24,
  };
}

function buildDefaultState(user) {
  return {
    profile: buildInitialProfileForUser(user),
    photos: INITIAL_USER_PHOTOS,
    preferences: INITIAL_PREFERENCES,
    passedIds: [],
    receivedLikes: INITIAL_RECEIVED_LIKES,
    sentLikes: INITIAL_SENT_LIKES,
    matches: INITIAL_MATCHES,
    conversations: INITIAL_CONVERSATIONS,
    engagements: INITIAL_ENGAGEMENT_REQUESTS,
    assignedGuardian: null,
    guardianHistory: [],
    verification: {
      status: 'NOT_SUBMITTED',
      history: [],
    },
    notifications: INITIAL_NOTIFICATIONS,
    recentActivity: INITIAL_RECENT_ACTIVITY,
    blockedUsers: [],
    mutedUsers: [],
    reportedUsers: [],
    settings: INITIAL_SETTINGS,
  };
}

function loadStateForUser(user) {
  const defaults = buildDefaultState(user);
  if (typeof window === 'undefined' || !window.localStorage) return defaults;
  try {
    const raw = window.localStorage.getItem(getStorageKey(user?.email));
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      profile: {
        ...defaults.profile,
        ...(parsed.profile || {}),
        firstName: user?.firstName || parsed.profile?.firstName || defaults.profile.firstName,
        lastName: user?.lastName || parsed.profile?.lastName || defaults.profile.lastName,
        email: user?.email || parsed.profile?.email || defaults.profile.email,
      },
      preferences: { ...defaults.preferences, ...(parsed.preferences || {}) },
      engagements: {
        ...defaults.engagements,
        ...(parsed.engagements || {}),
      },
      settings: {
        privacy: { ...defaults.settings.privacy, ...(parsed.settings?.privacy || {}) },
        notifications: {
          ...defaults.settings.notifications,
          ...(parsed.settings?.notifications || {}),
        },
      },
    };
  } catch {
    return defaults;
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.readAsDataURL(file);
  });
}

export function DaterProvider({ children }) {
  const { user, updateSessionUser } = useAuth();
  const [state, setState] = useState(() => loadStateForUser(user));
  const [candidates, setCandidates] = useState(SAMPLE_CANDIDATES);
  const [discoverPagination, setDiscoverPagination] = useState({
    page: 1,
    limit: 12,
    total: SAMPLE_CANDIDATES.length,
    totalPages: 1,
  });
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [typingByConv, setTypingByConv] = useState({});

  useEffect(() => {
    setState(loadStateForUser(user));
  }, [user?.email]);

  useEffect(() => {
    try {
      window.localStorage.setItem(getStorageKey(user?.email), JSON.stringify(state));
    } catch {
      // Ignore storage quota warnings
    }
  }, [state, user?.email]);

  const syncDaterFromShared = useCallback(() => {
    const shared = loadSharedWorkflowState();
    setState((prev) => {
      if (!prev.assignedGuardian) return prev;
      const eng = (shared.engagements || []).find(
        (e) =>
          e.assignmentId === prev.assignedGuardian.assignmentId ||
          e.coupleNames === prev.assignedGuardian.coupleLabel
      );
      if (!eng) return prev;

      const isVerifiedComplete = eng.caseStatus === 'Completed' || eng.verificationStatus === 'Approved';
      const isUnderVrf = eng.caseStatus === 'Under Verification';
      const isAcceptedActive =
        isVerifiedComplete ||
        isUnderVrf ||
        ['Accepted', 'Counselling In Progress'].includes(eng.caseStatus) ||
        eng.engagementStatus === 'Active Counselling' ||
        eng.engagementStatus === 'Guardian Active';

      const acceptedLabel = isVerifiedComplete
        ? 'Completed & Verified'
        : isUnderVrf
          ? 'Report Submitted • Under Verification'
          : isAcceptedActive
            ? 'Accepted • Active Guidance'
            : 'Pending Guardian Acceptance';

      const nextProgressReport = [
        { stage: 'Mutual GetMe Engage Confirmed', completed: true, date: 'Completed' },
        {
          stage: 'Guardian Assignment',
          completed: isAcceptedActive,
          date: isAcceptedActive ? 'Accepted' : 'Awaiting Guardian Acceptance',
        },
        {
          stage: 'Values & Family Readiness Session',
          completed: isUnderVrf || isVerifiedComplete,
          date: isUnderVrf || isVerifiedComplete ? 'Completed' : isAcceptedActive ? 'Scheduled' : 'Pending Acceptance',
        },
        {
          stage: 'Verification Team Clearance',
          completed: isVerifiedComplete,
          date: isVerifiedComplete ? 'Approved' : isUnderVrf ? 'Under Review' : 'Upcoming Milestone',
        },
      ];

      const nextVerifStatus =
        eng.verificationStatus === 'Approved'
          ? 'APPROVED'
          : eng.verificationStatus === 'More Information Required'
            ? 'MORE_INFO_REQUIRED'
            : eng.verificationStatus === 'Flagged'
              ? 'FLAGGED'
              : prev.verification?.status;

      if (
        prev.assignedGuardian.assignmentStatus === acceptedLabel &&
        prev.verification?.status === nextVerifStatus
      ) {
        return prev;
      }

      return {
        ...prev,
        assignedGuardian: {
          ...prev.assignedGuardian,
          assignmentStatus: acceptedLabel,
          progressReport: nextProgressReport,
        },
        ...(nextVerifStatus && prev.verification
          ? {
              verification: {
                ...prev.verification,
                status: nextVerifStatus,
              },
            }
          : {}),
      };
    });
  }, []);

  useEffect(() => {
    syncDaterFromShared();
    const handler = () => syncDaterFromShared();
    window.addEventListener(SHARED_WORKFLOW_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SHARED_WORKFLOW_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, [syncDaterFromShared]);

  const {
    profile,
    photos,
    preferences,
    passedIds,
    receivedLikes,
    sentLikes,
    matches,
    conversations,
    engagements,
    assignedGuardian,
    guardianHistory,
    verification,
    notifications,
    recentActivity,
    blockedUsers,
    mutedUsers = [],
    reportedUsers,
    settings,
  } = state;

  const primaryPhoto = useMemo(
    () =>
      photos.find((p) => p.isPrimary)?.url ||
      photos[0]?.url ||
      '/assets/images/profiles/aarav.jpg',
    [photos]
  );

  const profileCompletion = useMemo(
    () => calculateProfileCompletion(profile, photos),
    [profile, photos]
  );

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const unreadMessagesCount = useMemo(
    () => conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0),
    [conversations]
  );

  const activeEngagement = engagements.active[0] || null;

  const marriageJourney = useMemo(() => {
    const hasMatch = matches.length > 0;
    const hasEngage = engagements.active.length > 0;
    const hasGuardian = Boolean(assignedGuardian);
    const verifStatus = verification?.status || 'NOT_SUBMITTED';
    return {
      stages: [
        { key: 'profile', step: 1, title: 'Profile & Preferences Setup', completed: profileCompletion >= 70 },
        { key: 'match', step: 2, title: 'Mutual Match Established', completed: hasMatch },
        { key: 'engage', step: 3, title: 'GetMe Engage Active', completed: hasEngage },
        { key: 'guardian', step: 4, title: 'Guardian Assignment & Guidance', completed: hasGuardian },
        { key: 'verification', step: 5, title: 'Identity Verification Review', completed: verifStatus === 'APPROVED' },
      ],
    };
  }, [profileCompletion, matches.length, engagements.active.length, assignedGuardian, verification?.status]);

  const dashboardStats = useMemo(
    () => ({
      profileViews: profile.profileViews || 0,
      likesReceived: receivedLikes.length,
      likesSent: sentLikes.length,
      totalMatches: matches.length,
      unreadMessages: unreadMessagesCount,
      pendingEngagements: engagements.received.length + engagements.sent.length,
      profileCompletion,
    }),
    [
      profile.profileViews,
      receivedLikes.length,
      sentLikes.length,
      matches.length,
      unreadMessagesCount,
      engagements.received.length,
      engagements.sent.length,
      profileCompletion,
    ]
  );

  const getCandidateById = useCallback(
    (id) => SAMPLE_CANDIDATES.find((c) => c.id === id) || null,
    []
  );

  const isLiked = useCallback(
    (candidateId) => sentLikes.some((l) => l.candidateId === candidateId),
    [sentLikes]
  );

  const isMatched = useCallback(
    (candidateId) => matches.some((m) => m.candidateId === candidateId),
    [matches]
  );

  const refreshAllDaterData = useCallback(async () => {
    setState(loadStateForUser(user));
  }, [user]);

  const refreshProfile = useCallback(async () => profile, [profile]);

  const updateProfile = useCallback(
    async (updates) => {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...updates },
        recentActivity: [
          {
            id: `act-${Date.now()}`,
            type: 'profile',
            title: 'Profile Updated',
            detail: 'Your Dater profile details were saved.',
            time: 'Just now',
          },
          ...prev.recentActivity,
        ].slice(0, 12),
      }));
      if (updates.firstName || updates.lastName || updates.city || updates.country) {
        await updateSessionUser?.(
          {
            firstName: updates.firstName || user?.firstName,
            lastName: updates.lastName || user?.lastName,
          },
          true
        );
      }
      return { ...profile, ...updates };
    },
    [profile, updateSessionUser, user?.firstName, user?.lastName]
  );

  const addPhoto = useCallback(async (file, caption = '') => {
    const url = await readFileAsDataUrl(file);
    const newPhoto = {
      id: `photo-${Date.now()}`,
      url,
      caption: caption || 'Uploaded Portrait',
      isPrimary: false,
      uploadedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      photos: [...prev.photos, newPhoto],
    }));
    return newPhoto;
  }, []);

  const setPrimaryPhotoById = useCallback(async (photoId) => {
    setState((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => ({ ...p, isPrimary: p.id === photoId })),
    }));
  }, []);

  const deletePhotoById = useCallback(async (photoId) => {
    setState((prev) => {
      const remaining = prev.photos.filter((p) => p.id !== photoId);
      if (remaining.length > 0 && !remaining.some((p) => p.isPrimary)) {
        remaining[0] = { ...remaining[0], isPrimary: true };
      }
      return { ...prev, photos: remaining };
    });
  }, []);

  const reorderPhotoById = useCallback(async (photoId, direction) => {
    setState((prev) => {
      const list = [...prev.photos];
      const idx = list.findIndex((p) => p.id === photoId);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      const [moved] = list.splice(idx, 1);
      list.splice(targetIdx, 0, moved);
      return { ...prev, photos: list };
    });
  }, []);

  const savePreferences = useCallback(async (nextPrefs) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...nextPrefs },
    }));
    return nextPrefs;
  }, []);

  const resetPreferences = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      preferences: INITIAL_PREFERENCES,
    }));
    return INITIAL_PREFERENCES;
  }, []);

  const fetchDiscoverProfiles = useCallback(
    async (params = {}) => {
      const blockedSet = new Set(blockedUsers.map((b) => b.id));
      const passedSet = new Set(passedIds);

      let list = SAMPLE_CANDIDATES.filter(
        (c) => !blockedSet.has(c.id) && !passedSet.has(c.id)
      );

      if (params.q) {
        const q = params.q.toLowerCase();
        list = list.filter((c) =>
          `${c.name} ${c.city} ${c.state} ${c.occupation} ${c.education} ${c.religion}`
            .toLowerCase()
            .includes(q)
        );
      }
      if (params.maxAge) {
        list = list.filter((c) => Number(c.age) <= Number(params.maxAge));
      }
      if (params.location) {
        const loc = params.location.toLowerCase();
        list = list.filter((c) => `${c.city} ${c.state} ${c.country}`.toLowerCase().includes(loc));
      }
      if (params.religion) {
        list = list.filter((c) => c.religion.toLowerCase() === params.religion.toLowerCase());
      }
      if (params.education) {
        const edu = params.education.toLowerCase();
        list = list.filter((c) => c.education.toLowerCase().includes(edu));
      }
      if (params.occupation) {
        const occ = params.occupation.toLowerCase();
        list = list.filter((c) => c.occupation.toLowerCase().includes(occ));
      }
      if (params.maritalStatus) {
        list = list.filter((c) => c.maritalStatus === params.maritalStatus);
      }
      if (params.strictPreferences === 'true') {
        if (preferences.ageMin) list = list.filter((c) => c.age >= Number(preferences.ageMin));
        if (preferences.ageMax) list = list.filter((c) => c.age <= Number(preferences.ageMax));
        if (preferences.religion && !preferences.religion.toLowerCase().startsWith('open')) {
          list = list.filter((c) => c.religion.toLowerCase() === preferences.religion.toLowerCase());
        }
        if (
          preferences.maritalStatus &&
          !preferences.maritalStatus.toLowerCase().startsWith('open')
        ) {
          list = list.filter((c) => c.maritalStatus === preferences.maritalStatus);
        }
      }

      if (params.sortBy === 'age-asc') {
        list = [...list].sort((a, b) => a.age - b.age);
      } else if (params.sortBy === 'newest') {
        list = [...list].reverse();
      } else {
        list = [...list].sort((a, b) => (b.compatibilityScore || 0) - (a.compatibilityScore || 0));
      }

      const page = Math.max(1, Number(params.page || 1));
      const limit = Number(params.limit || 12);
      const total = list.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      const paged = list.slice((page - 1) * limit, page * limit);

      setCandidates(paged);
      setDiscoverPagination({ page, limit, total, totalPages });
      return { profiles: paged, pagination: { page, limit, total, totalPages } };
    },
    [blockedUsers, passedIds, preferences]
  );

  const viewCandidateProfile = useCallback(async (candidateId) => {
    return SAMPLE_CANDIDATES.find((c) => c.id === candidateId) || null;
  }, []);

  const likeCandidate = useCallback(
    async (candidateId) => {
      const candidate = SAMPLE_CANDIDATES.find((c) => c.id === candidateId);
      if (!candidate) return { matched: false };

      const alreadySent = sentLikes.some((l) => l.candidateId === candidateId);
      if (alreadySent) return { matched: isMatched(candidateId) };

      const hasLikedUs = receivedLikes.some((l) => l.candidateId === candidateId);

      setState((prev) => {
        if (hasLikedUs) {
          const nextMatch = {
            id: `match-${candidateId}`,
            candidateId,
            matchedDate: new Date().toISOString().slice(0, 10),
            stage: 'Communicating',
          };
          const hasConv = prev.conversations.some((c) => c.candidateId === candidateId);
          const nextConv = hasConv
            ? prev.conversations
            : [
                {
                  id: `conv-${candidateId}`,
                  candidateId,
                  unreadCount: 0,
                  lastUpdated: 'Just now',
                  messages: [
                    {
                      id: `m-${Date.now()}`,
                      sender: 'them',
                      text: `Namaste ${prev.profile.firstName || 'there'}! Excited that we mutually liked each other.`,
                      timestamp: 'Just now',
                      read: true,
                    },
                  ],
                },
                ...prev.conversations,
              ];

          return {
            ...prev,
            receivedLikes: prev.receivedLikes.filter((l) => l.candidateId !== candidateId),
            matches: prev.matches.some((m) => m.candidateId === candidateId)
              ? prev.matches
              : [nextMatch, ...prev.matches],
            conversations: nextConv,
            notifications: [
              {
                id: `notif-${Date.now()}`,
                category: 'Matches',
                title: `Mutual Match with ${candidate.name}`,
                message: `You and ${candidate.name} liked each other! Open Messages to start chatting.`,
                time: 'Just now',
                read: false,
              },
              ...prev.notifications,
            ],
            recentActivity: [
              {
                id: `act-${Date.now()}`,
                type: 'match',
                title: `Mutual Match Unlocked with ${candidate.name}`,
                detail: 'Conversation unlocked inside Messages.',
                time: 'Just now',
              },
              ...prev.recentActivity,
            ].slice(0, 12),
          };
        }

        return {
          ...prev,
          sentLikes: [
            {
              candidateId,
              likedAt: 'Just now',
              status: 'Awaiting Response',
            },
            ...prev.sentLikes,
          ],
          recentActivity: [
            {
              id: `act-${Date.now()}`,
              type: 'like',
              title: `Sent Like to ${candidate.name}`,
              detail: `${candidate.city} • ${candidate.occupation}`,
              time: 'Just now',
            },
            ...prev.recentActivity,
          ].slice(0, 12),
        };
      });

      return { matched: hasLikedUs };
    },
    [sentLikes, receivedLikes, isMatched]
  );

  const withdrawSentLike = useCallback(async (candidateId) => {
    setState((prev) => ({
      ...prev,
      sentLikes: prev.sentLikes.filter((l) => l.candidateId !== candidateId),
    }));
  }, []);

  const passCandidate = useCallback(async (candidateId) => {
    setState((prev) => ({
      ...prev,
      passedIds: prev.passedIds.includes(candidateId)
        ? prev.passedIds
        : [...prev.passedIds, candidateId],
    }));
  }, []);

  const restorePassedCandidates = useCallback(async () => {
    setState((prev) => ({ ...prev, passedIds: [] }));
  }, []);

  const unmatchById = useCallback(async (matchId) => {
    setState((prev) => {
      const target = prev.matches.find((m) => m.id === matchId || m.candidateId === matchId);
      const cid = target?.candidateId;
      return {
        ...prev,
        matches: prev.matches.filter((m) => m.id !== matchId && m.candidateId !== matchId),
        conversations: cid
          ? prev.conversations.filter((c) => c.candidateId !== cid)
          : prev.conversations,
      };
    });
  }, []);

  const joinConversationRoom = useCallback(() => {}, []);
  const loadConversationMessages = useCallback(async () => {}, []);

  const sendMessage = useCallback(async (convId, text) => {
    const clean = String(text || '').trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              lastUpdated: 'Just now',
              messages: [
                ...c.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text: clean,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                  read: true,
                },
              ],
            }
          : c
      ),
    }));
  }, []);

  const markConversationRead = useCallback(async (convId) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              unreadCount: 0,
              messages: c.messages.map((m) => ({ ...m, read: true })),
            }
          : c
      ),
    }));
  }, []);

  const emitTyping = useCallback((convId) => {
    setTypingByConv((prev) => ({ ...prev, [convId]: false }));
  }, []);
  const emitStopTyping = useCallback((convId) => {
    setTypingByConv((prev) => ({ ...prev, [convId]: false }));
  }, []);

  const sendEngagementRequest = useCallback(async (candidateId, messageText) => {
    const candidate = SAMPLE_CANDIDATES.find((c) => c.id === candidateId);
    if (!candidate) return;
    setState((prev) => ({
      ...prev,
      engagements: {
        ...prev.engagements,
        sent: [
          {
            id: `eng-sent-${Date.now()}`,
            candidateId,
            requestDate: new Date().toISOString().slice(0, 10),
            status: 'Awaiting Partner Acceptance',
            message:
              messageText ||
              `Would you like to formalize our intention through GetMe Engage?`,
          },
          ...prev.engagements.sent,
        ],
      },
      notifications: [
        {
          id: `notif-${Date.now()}`,
          category: 'Engagement',
          title: 'GetMe Engage Invitation Sent',
          message: `Invitation sent to ${candidate.name}.`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const respondEngagementRequest = useCallback(async (engId, action) => {
    const decision =
      action === true || action === 'accept'
        ? 'accept'
        : action === 'later'
          ? 'later'
          : 'decline';

    setState((prev) => {
      const req = prev.engagements.received.find((e) => e.id === engId);
      if (!req) return prev;
      const cand = SAMPLE_CANDIDATES.find((c) => c.id === req.candidateId);

      if (decision === 'later') {
        return {
          ...prev,
          engagements: {
            ...prev.engagements,
            received: prev.engagements.received.map((e) =>
              e.id === engId ? { ...e, status: 'Considering Later' } : e
            ),
          },
          notifications: [
            {
              id: `notif-${Date.now()}`,
              category: 'Engagement',
              title: 'Saved to Consider Later',
              message: `Engagement request from ${cand?.name || 'your match'} marked as Consider Later.`,
              time: 'Just now',
              read: false,
            },
            ...prev.notifications,
          ],
        };
      }

      if (decision === 'decline') {
        return {
          ...prev,
          engagements: {
            ...prev.engagements,
            received: prev.engagements.received.filter((e) => e.id !== engId),
            history: [
              {
                id: `eng-hist-${Date.now()}`,
                candidateName: cand?.name || 'Partner',
                photo: cand?.photo || '/assets/images/story-couple-1.jpg',
                date: new Date().toISOString().slice(0, 10),
                outcome: 'Declined Respectfully',
                notes: 'Invitation declined by member.',
              },
              ...prev.engagements.history,
            ],
          },
        };
      }

      const activeEntry = {
        ...req,
        status: 'Active • Guardian Assigned',
        activatedDate: new Date().toISOString().slice(0, 10),
      };

      const coupleLabel = `${prev.profile.firstName || 'You'} & ${cand?.name || 'Partner'}`;
      const assignmentId = `ASN-${Math.floor(9050 + Math.random() * 940)}`;
      const coupleId = `CPL-${Math.floor(510 + Math.random() * 480)}`;
      const today = new Date().toISOString().slice(0, 10);

      syncDaterEngagementActivated({
        coupleId,
        assignmentId,
        coupleNames: coupleLabel,
        guardianId: 'GRD-2048',
        guardianName: ASSIGNED_GUARDIAN_TEMPLATE.name || 'Rahul Sharma',
      });

      const guardianObj = {
        ...ASSIGNED_GUARDIAN_TEMPLATE,
        assignmentId,
        coupleId,
        coupleLabel,
        assignmentStatus: 'Pending Guardian Acceptance',
        assignedDate: today,
        notes: [],
      };

      return {
        ...prev,
        engagements: {
          ...prev.engagements,
          received: prev.engagements.received.filter((e) => e.id !== engId),
          active: [activeEntry, ...prev.engagements.active],
        },
        assignedGuardian: guardianObj,
        guardianHistory: [guardianObj, ...prev.guardianHistory],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            category: 'Guardian Assignment',
            title: 'GetMe Engage Activated & Guardian Assigned',
            message: `${guardianObj.name} has been assigned to guide your GetMe Engage journey with ${cand?.name || 'your partner'}.`,
            time: 'Just now',
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const cancelEngagementRequest = useCallback(async (engId) => {
    setState((prev) => ({
      ...prev,
      engagements: {
        ...prev.engagements,
        sent: prev.engagements.sent.filter((e) => e.id !== engId),
      },
    }));
  }, []);

  const requestGuardianCheckIn = useCallback(async (note) => {
    setState((prev) => {
      if (!prev.assignedGuardian) return prev;
      return {
        ...prev,
        assignedGuardian: {
          ...prev.assignedGuardian,
          notes: [
            ...(prev.assignedGuardian.notes || []),
            {
              authorName: `${prev.profile.firstName} ${prev.profile.lastName}`.trim() || 'Member',
              content: note,
            },
          ],
        },
        notifications: [
          {
            id: `notif-${Date.now()}`,
            category: 'Guardian Assignment',
            title: 'Guardian Check-In Requested',
            message: `Your Guardian received your check-in note: "${note}"`,
            time: 'Just now',
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const submitVerificationPackage = useCallback(async (payload) => {
    setState((prev) => ({
      ...prev,
      verification: {
        ...prev.verification,
        status: 'PENDING_REVIEW',
        documentType: payload.documentType,
        fullLegalName: payload.fullLegalName,
        city: payload.city,
        submittedAt: new Date().toISOString().slice(0, 10),
        history: [
          {
            id: `ver-${Date.now()}`,
            documentType: payload.documentType,
            status: 'PENDING_REVIEW',
            submittedAt: new Date().toISOString().slice(0, 10),
          },
          ...(prev.verification?.history || []),
        ],
      },
      notifications: [
        {
          id: `notif-${Date.now()}`,
          category: 'Verification',
          title: 'Verification Package Submitted',
          message: `${payload.documentType} verification documents are queued for review.`,
          time: 'Just now',
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const blockCandidate = useCallback(async (candidateId) => {
    const candidate = SAMPLE_CANDIDATES.find((c) => c.id === candidateId);
    if (!candidate) return;
    setState((prev) => ({
      ...prev,
      blockedUsers: prev.blockedUsers.some((b) => b.id === candidateId)
        ? prev.blockedUsers
        : [
            {
              id: candidateId,
              name: candidate.name,
              photo: candidate.photo,
              blockedAt: new Date().toISOString().slice(0, 10),
            },
            ...prev.blockedUsers,
          ],
    }));
  }, []);

  const unblockCandidate = useCallback(async (candidateId) => {
    setState((prev) => ({
      ...prev,
      blockedUsers: prev.blockedUsers.filter((b) => b.id !== candidateId),
    }));
  }, []);

  const muteCandidate = useCallback(async (candidateId) => {
    setState((prev) => {
      const current = prev.mutedUsers || [];
      const exists = current.includes(candidateId);
      return {
        ...prev,
        mutedUsers: exists ? current.filter((id) => id !== candidateId) : [...current, candidateId],
      };
    });
  }, []);

  const reportCandidate = useCallback(async (candidateId, title, category, description) => {
    const candidate = SAMPLE_CANDIDATES.find((c) => c.id === candidateId);
    const reporterName = `${state.profile?.firstName || ''} ${state.profile?.lastName || ''}`.trim() || 'Dater Member';

    publishComplaintToAdminQueue({
      reporterName,
      reporterId: state.profile?.id || 'USR-DATER',
      reportedUserName: candidate?.name || 'Member',
      reportedUserId: candidateId,
      category: category || 'Misrepresentation',
      description: description || title || 'Safety report submitted by Dater.',
    });

    setState((prev) => ({
      ...prev,
      reportedUsers: [
        {
          id: `rep-${Date.now()}`,
          targetId: candidateId,
          targetName: candidate?.name || 'Member',
          reason: title,
          category,
          description,
          status: 'Submitted to Moderation',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.reportedUsers,
      ],
    }));
  }, [state.profile]);

  const markNotificationRead = useCallback(async (notifId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notifId ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const deleteNotification = useCallback(async (notifId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== notifId),
    }));
  }, []);

  const updateSettings = useCallback(async (section, key, value) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [section]: {
          ...prev.settings[section],
          [key]: value,
        },
      },
    }));
  }, []);

  const updatePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      return mockChangePassword({
        email: user?.email,
        currentPassword,
        newPassword,
      });
    },
    [user?.email]
  );

  const value = {
    daterLoading: false,
    daterError: '',
    refreshAllDaterData,
    refreshProfile,
    dashboardStats,
    profile,
    photos,
    primaryPhoto,
    profileCompletion,
    preferences,
    candidates,
    discoverPagination,
    passedCount: passedIds.length,
    passedIds,
    receivedLikes,
    sentLikes,
    matches,
    conversations,
    typingByConv,
    engagements,
    activeEngagement,
    assignedGuardian,
    guardianHistory,
    verification,
    marriageJourney,
    notifications,
    unreadNotificationsCount,
    unreadMessagesCount,
    recentActivity,
    blockedUsers,
    mutedUsers,
    reportedUsers,
    settings,
    globalSearchQuery,
    setGlobalSearchQuery,
    getCandidateById,
    isLiked,
    isMatched,
    updateProfile,
    addPhoto,
    setPrimaryPhotoById,
    deletePhotoById,
    reorderPhotoById,
    savePreferences,
    resetPreferences,
    fetchDiscoverProfiles,
    viewCandidateProfile,
    likeCandidate,
    withdrawSentLike,
    passCandidate,
    restorePassedCandidates,
    unmatchById,
    joinConversationRoom,
    loadConversationMessages,
    sendMessage,
    markConversationRead,
    emitTyping,
    emitStopTyping,
    sendEngagementRequest,
    respondEngagementRequest,
    cancelEngagementRequest,
    requestGuardianCheckIn,
    submitVerificationPackage,
    blockCandidate,
    unblockCandidate,
    muteCandidate,
    reportCandidate,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    updateSettings,
    updatePassword,
  };

  return <DaterContext.Provider value={value}>{children}</DaterContext.Provider>;
}

export function useDater() {
  const ctx = useContext(DaterContext);
  if (!ctx) {
    throw new Error('useDater must be used inside DaterProvider');
  }
  return ctx;
}
