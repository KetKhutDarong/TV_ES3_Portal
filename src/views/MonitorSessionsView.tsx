<<<<<<< HEAD
import React, { useState, useEffect, useRef } from "react";
import {
  api,
  SessionItem,
  SessionDetailResponse,
  RosterMember,
} from "../services/api.js";
import { useAuth } from "../context/AuthContext.js";
import { getLocalDateStr, parseScheduleSlots } from "../utils/schedule.js";
=======
import React, { useState, useEffect, useRef } from 'react';
import { api, SessionItem, SessionDetailResponse, RosterMember } from '../services/api.js';
import { useAuth } from '../context/AuthContext.js';
import { getLocalDateStr, parseScheduleSlots } from '../utils/schedule.js';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
import {
  PlusCircle,
  QrCode,
  CheckCircle,
  Filter,
  ArrowLeft,
  RefreshCw,
  Clock,
  UserCheck,
  Search,
  Users,
  Check,
  X,
  Calendar,
  Edit2,
  Trash2,
  CalendarOff,
  ShieldCheck,
  ShieldAlert,
  MapPin,
  AlertTriangle,
  RotateCcw,
  CalendarPlus,
  Link2,
<<<<<<< HEAD
  Copy,
} from "lucide-react";
import { StatusBadge } from "../components/StatusBadge.js";
import { ProjectorQrModal } from "../components/ProjectorQrModal.js";
import { ManualCorrectionModal } from "../components/ManualCorrectionModal.js";
import { ScheduleMakeUpModal } from "../components/ScheduleMakeUpModal.js";
import {
  Button,
  PageHeader,
  ConfirmDialog,
} from "../components/common/index.js";
import { getCurrentLocationSafe } from "../utils/deviceId.js";
=======
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge.js';
import { ProjectorQrModal } from '../components/ProjectorQrModal.js';
import { ManualCorrectionModal } from '../components/ManualCorrectionModal.js';
import { ScheduleMakeUpModal } from '../components/ScheduleMakeUpModal.js';
import { Button, PageHeader, ConfirmDialog } from '../components/common/index.js';
import { getCurrentLocationSafe } from '../utils/deviceId.js';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

export interface CreateSessionPrefill {
  subjectId: string;
  semesterId?: string;
  sessionDate?: string;
  startTime?: string;
  endTime?: string;
  room?: string;
  topic?: string;
  createBothPeriods?: boolean;
  autoSyncBothPeriods?: boolean;
}

interface MonitorSessionsViewProps {
  initialSessionId?: string | null;
  onClearInitialSession?: () => void;
  initialCreatePrefill?: CreateSessionPrefill | null;
  onClearInitialCreatePrefill?: () => void;
  isSubMonitorMode?: boolean;
}

export const MonitorSessionsView: React.FC<MonitorSessionsViewProps> = ({
  initialSessionId,
  onClearInitialSession,
  initialCreatePrefill,
  onClearInitialCreatePrefill,
  isSubMonitorMode = false,
}) => {
  const { showToast, tr } = useAuth();
  const [sessions, setSessions] = useState<SessionItem[]>([]);
<<<<<<< HEAD
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    initialSessionId || null,
  );
  const [sessionDetail, setSessionDetail] =
    useState<SessionDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<
    "ALL" | "ACTIVE" | "CLOSED" | "CANCELLED"
  >("ALL");
  const [rosterSearch, setRosterSearch] = useState<string>("");
  const [rosterStatusFilter, setRosterStatusFilter] = useState<
    | "ALL"
    | "PRESENT"
    | "PERMISSION"
    | "EXCUSED"
    | "ABSENT"
    | "UNMARKED"
    | "FLAGGED"
  >("ALL");
  const [reviewingStudentId, setReviewingStudentId] = useState<string | null>(
    null,
  );

  // Modals & CRUD
  const [projectorSessionId, setProjectorSessionId] = useState<string | null>(
    null,
  );
  const [correctionTarget, setCorrectionTarget] = useState<RosterMember | null>(
    null,
  );
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [editingSession, setEditingSession] = useState<SessionItem | null>(
    null,
  );
  const [sessionToDelete, setSessionToDelete] = useState<SessionItem | null>(
    null,
  );
  const [isDeletingSession, setIsDeletingSession] = useState<boolean>(false);
  const [sessionIdToFinalize, setSessionIdToFinalize] = useState<string | null>(
    null,
  );
  const [isFinalizingSession, setIsFinalizingSession] =
    useState<boolean>(false);
  const [sessionToCancel, setSessionToCancel] = useState<SessionItem | null>(
    null,
  );
  const [cancelModalReason, setCancelModalReason] = useState<string>("");
  const [isCancellingSession, setIsCancellingSession] =
    useState<boolean>(false);
  const [restoringSessionId, setRestoringSessionId] = useState<string | null>(
    null,
  );
=======
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(initialSessionId || null);
  const [sessionDetail, setSessionDetail] = useState<SessionDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'CLOSED' | 'CANCELLED'>('ALL');
  const [rosterSearch, setRosterSearch] = useState<string>('');
  const [rosterStatusFilter, setRosterStatusFilter] = useState<
    'ALL' | 'PRESENT' | 'PERMISSION' | 'EXCUSED' | 'ABSENT' | 'UNMARKED' | 'FLAGGED'
  >('ALL');
  const [reviewingStudentId, setReviewingStudentId] = useState<string | null>(null);

  // Modals & CRUD
  const [projectorSessionId, setProjectorSessionId] = useState<string | null>(null);
  const [correctionTarget, setCorrectionTarget] = useState<RosterMember | null>(null);
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [editingSession, setEditingSession] = useState<SessionItem | null>(null);
  const [sessionToDelete, setSessionToDelete] = useState<SessionItem | null>(null);
  const [isDeletingSession, setIsDeletingSession] = useState<boolean>(false);
  const [sessionIdToFinalize, setSessionIdToFinalize] = useState<string | null>(null);
  const [isFinalizingSession, setIsFinalizingSession] = useState<boolean>(false);
  const [sessionToCancel, setSessionToCancel] = useState<SessionItem | null>(null);
  const [cancelModalReason, setCancelModalReason] = useState<string>('');
  const [isCancellingSession, setIsCancellingSession] = useState<boolean>(false);
  const [restoringSessionId, setRestoringSessionId] = useState<string | null>(null);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const [makeUpTarget, setMakeUpTarget] = useState<SessionItem | null>(null);
  const [isUpdatingSession, setIsUpdatingSession] = useState<boolean>(false);

  // Edit Session Form
<<<<<<< HEAD
  const [editTopic, setEditTopic] = useState<string>("");
  const [editLectureNumber, setEditLectureNumber] = useState<string>("");
  const [editRoom, setEditRoom] = useState<string>("");
  const [editCheckinOpen, setEditCheckinOpen] = useState<string>("");
  const [editCheckinClose, setEditCheckinClose] = useState<string>("");
  const [editGpsMode, setEditGpsMode] = useState<"OFF" | "FLAG" | "STRICT">(
    "OFF",
  );
  const [editGpsLat, setEditGpsLat] = useState<string>("");
  const [editGpsLng, setEditGpsLng] = useState<string>("");
=======
  const [editTopic, setEditTopic] = useState<string>('');
  const [editLectureNumber, setEditLectureNumber] = useState<string>('');
  const [editRoom, setEditRoom] = useState<string>('');
  const [editCheckinOpen, setEditCheckinOpen] = useState<string>('');
  const [editCheckinClose, setEditCheckinClose] = useState<string>('');
  const [editGpsMode, setEditGpsMode] = useState<'OFF' | 'FLAG' | 'STRICT'>('OFF');
  const [editGpsLat, setEditGpsLat] = useState<string>('');
  const [editGpsLng, setEditGpsLng] = useState<string>('');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const [editGpsRadius, setEditGpsRadius] = useState<number>(200);
  const [isCapturingEditGps, setIsCapturingEditGps] = useState<boolean>(false);

  // New Session Form
  const [subjects, setSubjects] = useState<any[]>([]);
  const [semesters, setSemesters] = useState<any[]>([]);
<<<<<<< HEAD
  const [newSubId, setNewSubId] = useState<string>("");
  const [newSemId, setNewSemId] = useState<string>("");
  const [newDate, setNewDate] = useState<string>(() => getLocalDateStr());
  const [newStartTime, setNewStartTime] = useState<string>("08:30");
  const [newEndTime, setNewEndTime] = useState<string>("10:00");
  const [newCheckinOpen, setNewCheckinOpen] = useState<string>("08:30");
  const [newCheckinClose, setNewCheckinClose] = useState<string>("10:00");
  const [newRoom, setNewRoom] = useState<string>("");
  const [newTopic, setNewTopic] = useState<string>("");
  const [newLectureNumber, setNewLectureNumber] = useState<string>("");
  const [newRotationInterval, setNewRotationInterval] = useState<number>(45);
  const [newGpsMode, setNewGpsMode] = useState<"OFF" | "FLAG" | "STRICT">(
    "OFF",
  );
  const [newGpsLat, setNewGpsLat] = useState<string>("");
  const [newGpsLng, setNewGpsLng] = useState<string>("");
=======
  const [newSubId, setNewSubId] = useState<string>('');
  const [newSemId, setNewSemId] = useState<string>('');
  const [newDate, setNewDate] = useState<string>(() => getLocalDateStr());
  const [newStartTime, setNewStartTime] = useState<string>('08:30');
  const [newEndTime, setNewEndTime] = useState<string>('10:00');
  const [newCheckinOpen, setNewCheckinOpen] = useState<string>('08:30');
  const [newCheckinClose, setNewCheckinClose] = useState<string>('10:00');
  const [newRoom, setNewRoom] = useState<string>('');
  const [newTopic, setNewTopic] = useState<string>('');
  const [newLectureNumber, setNewLectureNumber] = useState<string>('');
  const [newRotationInterval, setNewRotationInterval] = useState<number>(45);
  const [newGpsMode, setNewGpsMode] = useState<'OFF' | 'FLAG' | 'STRICT'>('OFF');
  const [newGpsLat, setNewGpsLat] = useState<string>('');
  const [newGpsLng, setNewGpsLng] = useState<string>('');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const [newGpsRadius, setNewGpsRadius] = useState<number>(200);
  const [isCapturingNewGps, setIsCapturingNewGps] = useState<boolean>(false);
  const [createBothPeriods, setCreateBothPeriods] = useState<boolean>(true);
  const [autoSyncBothPeriods, setAutoSyncBothPeriods] = useState<boolean>(true);
  const [createAsCancelled, setCreateAsCancelled] = useState<boolean>(false);
<<<<<<< HEAD
  const [createCancelReason, setCreateCancelReason] = useState<string>(
    "Lecturer on leave (No class)",
  );
  const hasPrefillRef = useRef<boolean>(Boolean(initialCreatePrefill));
  const [isTogglingSync, setIsTogglingSync] = useState<boolean>(false);
  const [copyTargetSession, setCopyTargetSession] = useState<{
    id: string;
    lectureNumber: string;
    startTime: string;
    endTime: string;
  } | null>(null);
  const [isCopyingToLinked, setIsCopyingToLinked] = useState<boolean>(false);
=======
  const [createCancelReason, setCreateCancelReason] = useState<string>('Lecturer on leave (No class)');
  const hasPrefillRef = useRef<boolean>(Boolean(initialCreatePrefill));
  const [isTogglingSync, setIsTogglingSync] = useState<boolean>(false);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const [isCreating, setIsCreating] = useState<boolean>(false);

  const fetchSessions = async () => {
    try {
      setIsLoading(true);
      const [sessRes, subRes, semRes] = await Promise.all([
        api.getSessions(),
        api.getSubjects(),
        api.getSemesters(),
      ]);

      if (sessRes.success) setSessions(sessRes.sessions);
      if (subRes.success) {
        setSubjects(subRes.subjects);
        if (subRes.subjects.length > 0 && !newSubId && !hasPrefillRef.current) {
          const first = subRes.subjects[0];
          setNewSubId(first.id);
<<<<<<< HEAD
          const slots = parseScheduleSlots(
            first.schedule,
            first.room,
            first.periods,
          );
          setCreateBothPeriods(slots.length >= 2);
          setAutoSyncBothPeriods(slots.length >= 2);
          setNewRoom(slots[0]?.room || first.room || "");
=======
          const slots = parseScheduleSlots(first.schedule, first.room, first.periods);
          setCreateBothPeriods(slots.length >= 2);
          setAutoSyncBothPeriods(slots.length >= 2);
          setNewRoom(slots[0]?.room || first.room || '');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
          if (slots.length > 0 && slots[0].startTime < slots[0].endTime) {
            setNewStartTime(slots[0].startTime);
            setNewEndTime(slots[0].endTime);
            setNewCheckinOpen(slots[0].startTime);
            setNewCheckinClose(slots[0].endTime);
          }
        }
      }
      if (semRes.success) {
        setSemesters(semRes.semesters);
        const activeSem = semRes.semesters.find((s) => s.isActive);
        if (activeSem) setNewSemId((prev) => prev || activeSem.id);
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to load sessions", "បរាជ័យក្នុងការផ្ទុកវគ្គសិក្សា"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to load sessions', 'បរាជ័យក្នុងការផ្ទុកវគ្គសិក្សា'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsLoading(false);
    }
  };

  const fetchSessionDetail = async (id: string) => {
    try {
      setIsLoading(true);
      const res = await api.getSessionDetail(id);
      if (res.success) {
        setSessionDetail(res);
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr(
            "Failed to fetch session detail",
            "បរាជ័យក្នុងការទាញយកព័ត៌មានលម្អិតវគ្គសិក្សា",
          ),
        "error",
      );
=======
      showToast(err.message || tr('Failed to fetch session detail', 'បរាជ័យក្នុងការទាញយកព័ត៌មានលម្អិតវគ្គសិក្សា'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    if (selectedSessionId) {
      fetchSessionDetail(selectedSessionId);
    } else {
      setSessionDetail(null);
    }
  }, [selectedSessionId]);

  useEffect(() => {
    if (!initialCreatePrefill) return;
    hasPrefillRef.current = true;
    setNewSubId(initialCreatePrefill.subjectId);
    if (initialCreatePrefill.semesterId) {
      setNewSemId(initialCreatePrefill.semesterId);
    }
    setNewDate(initialCreatePrefill.sessionDate || getLocalDateStr());
<<<<<<< HEAD
    const start = initialCreatePrefill.startTime || "17:30";
    const end = initialCreatePrefill.endTime || "19:00";
=======
    const start = initialCreatePrefill.startTime || '17:30';
    const end = initialCreatePrefill.endTime || '19:00';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    setNewStartTime(start);
    setNewEndTime(end);
    setNewCheckinOpen(start);
    setNewCheckinClose(end);
<<<<<<< HEAD
    setNewRoom(initialCreatePrefill.room || "");
    setNewTopic(initialCreatePrefill.topic || "");
    setNewLectureNumber("");
=======
    setNewRoom(initialCreatePrefill.room || '');
    setNewTopic(initialCreatePrefill.topic || '');
    setNewLectureNumber('');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    setNewRotationInterval(45);
    setCreateBothPeriods(Boolean(initialCreatePrefill.createBothPeriods));
    setAutoSyncBothPeriods(Boolean(initialCreatePrefill.autoSyncBothPeriods));
    setCreateAsCancelled(false);
<<<<<<< HEAD
    setNewGpsMode("OFF");
    setNewGpsLat("");
    setNewGpsLng("");
=======
    setNewGpsMode('OFF');
    setNewGpsLat('');
    setNewGpsLng('');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    setNewGpsRadius(200);
    setShowCreateModal(true);
    onClearInitialCreatePrefill?.();
  }, [initialCreatePrefill, onClearInitialCreatePrefill]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubId || !newDate || !newStartTime || !newEndTime) {
<<<<<<< HEAD
      showToast(
        tr("Please fill in required fields.", "សូមបំពេញប្រអប់ដែលតម្រូវ។"),
        "error",
      );
=======
      showToast(tr('Please fill in required fields.', 'សូមបំពេញប្រអប់ដែលតម្រូវ។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      return;
    }
    if (newStartTime >= newEndTime) {
      showToast(
        tr(
<<<<<<< HEAD
          "End time must be later than start time.",
          "ម៉ោងបញ្ចប់ត្រូវតែក្រោយម៉ោងចាប់ផ្តើម។",
        ),
        "error",
      );
      return;
    }
    if (
      newCheckinOpen &&
      newCheckinClose &&
      newCheckinOpen >= newCheckinClose
    ) {
      showToast(
        tr(
          "Check-in close time must be later than check-in open time.",
          "ម៉ោងបិទការស្កេនត្រូវតែក្រោយម៉ោងបើកការស្កេន។",
        ),
        "error",
=======
          'End time must be later than start time.',
          'ម៉ោងបញ្ចប់ត្រូវតែក្រោយម៉ោងចាប់ផ្តើម។'
        ),
        'error'
      );
      return;
    }
    if (newCheckinOpen && newCheckinClose && newCheckinOpen >= newCheckinClose) {
      showToast(
        tr(
          'Check-in close time must be later than check-in open time.',
          'ម៉ោងបិទការស្កេនត្រូវតែក្រោយម៉ោងបើកការស្កេន។'
        ),
        'error'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      );
      return;
    }

    try {
      setIsCreating(true);
      const res = await api.createSession({
        subjectId: newSubId,
        semesterId: newSemId,
        sessionDate: newDate,
        startTime: newStartTime,
        endTime: newEndTime,
        checkinOpenTime: newCheckinOpen || newStartTime,
        checkinCloseTime: newCheckinClose || newEndTime,
        room: newRoom.trim() || undefined,
<<<<<<< HEAD
        topic:
          newTopic.trim() ||
          (newLectureNumber
            ? `Lecture ${newLectureNumber}`
            : "Class Session & Attendance"),
        lectureNumber: newLectureNumber ? newLectureNumber.trim() : undefined,
        rotationIntervalSeconds: newRotationInterval,
        createBothPeriods,
        autoSyncLinkedSessions:
          createBothPeriods && !(!isSubMonitorMode && createAsCancelled)
            ? autoSyncBothPeriods
            : false,
        status: !isSubMonitorMode && createAsCancelled ? "CANCELLED" : "ACTIVE",
        cancellationReason:
          !isSubMonitorMode && createAsCancelled
            ? createCancelReason.trim() || "Lecturer on leave (No class)"
            : undefined,
        postAnnouncement: !isSubMonitorMode && createAsCancelled,
        gpsCheckMode:
          !isSubMonitorMode && createAsCancelled ? "OFF" : newGpsMode,
        gpsLat:
          !(!isSubMonitorMode && createAsCancelled) &&
          newGpsMode !== "OFF" &&
          newGpsLat.trim() !== ""
            ? Number(newGpsLat)
            : null,
        gpsLng:
          !(!isSubMonitorMode && createAsCancelled) &&
          newGpsMode !== "OFF" &&
          newGpsLng.trim() !== ""
            ? Number(newGpsLng)
            : null,
=======
        topic: newTopic.trim() || (newLectureNumber ? `Lecture ${newLectureNumber}` : 'Class Session & Attendance'),
        lectureNumber: newLectureNumber ? newLectureNumber.trim() : undefined,
        rotationIntervalSeconds: newRotationInterval,
        createBothPeriods,
        autoSyncLinkedSessions: createBothPeriods && !(!isSubMonitorMode && createAsCancelled) ? autoSyncBothPeriods : false,
        status: !isSubMonitorMode && createAsCancelled ? 'CANCELLED' : 'ACTIVE',
        cancellationReason: !isSubMonitorMode && createAsCancelled ? createCancelReason.trim() || 'Lecturer on leave (No class)' : undefined,
        postAnnouncement: !isSubMonitorMode && createAsCancelled,
        gpsCheckMode: !isSubMonitorMode && createAsCancelled ? 'OFF' : newGpsMode,
        gpsLat: !(!isSubMonitorMode && createAsCancelled) && newGpsMode !== 'OFF' && newGpsLat.trim() !== '' ? Number(newGpsLat) : null,
        gpsLng: !(!isSubMonitorMode && createAsCancelled) && newGpsMode !== 'OFF' && newGpsLng.trim() !== '' ? Number(newGpsLng) : null,
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        gpsRadiusMeters: newGpsRadius,
      });

      if (res.success) {
        showToast(
<<<<<<< HEAD
          res.message ||
            tr(
              "New attendance session created successfully!",
              "បានបង្កើតវគ្គវត្តមានថ្មីដោយជោគជ័យ!",
            ),
          "success",
=======
          res.message || tr('New attendance session created successfully!', 'បានបង្កើតវគ្គវត្តមានថ្មីដោយជោគជ័យ!'),
          'success'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        );
        setShowCreateModal(false);
        setCreateAsCancelled(false);
        await fetchSessions();
        setSelectedSessionId(res.session.id);
<<<<<<< HEAD
        if (res.session.status === "ACTIVE") {
=======
        if (res.session.status === 'ACTIVE') {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
          setProjectorSessionId(res.session.id);
        }
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to create session", "បរាជ័យក្នុងការបង្កើតវគ្គសិក្សា"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to create session', 'បរាជ័យក្នុងការបង្កើតវគ្គសិក្សា'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsCreating(false);
    }
  };

  const handleFinalize = (id: string) => {
    setSessionIdToFinalize(id);
  };

  const handleConfirmFinalize = async () => {
    if (!sessionIdToFinalize) return;
    const id = sessionIdToFinalize;
    try {
      setIsFinalizingSession(true);
      const res = await api.finalizeSession(id);
      if (res.success) {
<<<<<<< HEAD
        showToast(
          res.message || tr("Session finalized.", "វគ្គសិក្សាត្រូវបានបញ្ចប់។"),
          "success",
        );
=======
        showToast(res.message || tr('Session finalized.', 'វគ្គសិក្សាត្រូវបានបញ្ចប់។'), 'success');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        setSessionIdToFinalize(null);
        fetchSessions();
        if (selectedSessionId === id) {
          fetchSessionDetail(id);
        }
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to finalize session", "បរាជ័យក្នុងការបញ្ចប់វគ្គសិក្សា"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to finalize session', 'បរាជ័យក្នុងការបញ្ចប់វគ្គសិក្សា'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsFinalizingSession(false);
    }
  };

<<<<<<< HEAD
  const handleCaptureClassroomGps = async (target: "create" | "edit") => {
    const setBusy =
      target === "create" ? setIsCapturingNewGps : setIsCapturingEditGps;
=======
  const handleCaptureClassroomGps = async (target: 'create' | 'edit') => {
    const setBusy = target === 'create' ? setIsCapturingNewGps : setIsCapturingEditGps;
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    try {
      setBusy(true);
      const res = await getCurrentLocationSafe(10000);
      if (!res.location) {
        showToast(
          tr(
<<<<<<< HEAD
            "Could not read GPS location. Allow location permission in your browser or enter coordinates manually.",
            "មិនអាចទទួលយកទីតាំង GPS បានទេ។ សូមអនុញ្ញាតទីតាំងក្នុងកម្មវិធីរុករក ឬបញ្ចូលកូអរដោនេដោយដៃ។",
          ),
          "error",
=======
            'Could not read GPS location. Allow location permission in your browser or enter coordinates manually.',
            'មិនអាចទទួលយកទីតាំង GPS បានទេ។ សូមអនុញ្ញាតទីតាំងក្នុងកម្មវិធីរុករក ឬបញ្ចូលកូអរដោនេដោយដៃ។'
          ),
          'error'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        );
        return;
      }
      const latStr = res.location.lat.toFixed(6);
      const lngStr = res.location.lng.toFixed(6);
<<<<<<< HEAD
      if (target === "create") {
        setNewGpsLat(latStr);
        setNewGpsLng(lngStr);
        if (newGpsMode === "OFF") setNewGpsMode("FLAG");
      } else {
        setEditGpsLat(latStr);
        setEditGpsLng(lngStr);
        if (editGpsMode === "OFF") setEditGpsMode("FLAG");
      }
      showToast(
        tr(
          `Classroom location captured (${latStr}, ${lngStr}${res.location.accuracyMeters ? `, ±${res.location.accuracyMeters}m` : ""}).`,
          `បានចាប់ទីតាំងថ្នាក់រៀនរួចរាល់ (${latStr}, ${lngStr})។`,
        ),
        "success",
=======
      if (target === 'create') {
        setNewGpsLat(latStr);
        setNewGpsLng(lngStr);
        if (newGpsMode === 'OFF') setNewGpsMode('FLAG');
      } else {
        setEditGpsLat(latStr);
        setEditGpsLng(lngStr);
        if (editGpsMode === 'OFF') setEditGpsMode('FLAG');
      }
      showToast(
        tr(
          `Classroom location captured (${latStr}, ${lngStr}${res.location.accuracyMeters ? `, ±${res.location.accuracyMeters}m` : ''}).`,
          `បានចាប់ទីតាំងថ្នាក់រៀនរួចរាល់ (${latStr}, ${lngStr})។`
        ),
        'success'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      );
    } finally {
      setBusy(false);
    }
  };

<<<<<<< HEAD
  const handleReviewFlagged = async (
    studentId: string,
    action: "APPROVE" | "MARK_ABSENT",
  ) => {
    if (!selectedSessionId || reviewingStudentId) return;
    try {
      setReviewingStudentId(studentId);
      const res = await api.reviewFlaggedAttendance(
        selectedSessionId,
        studentId,
        action,
      );
      if (res.success) {
        showToast(res.message, action === "APPROVE" ? "success" : "info");
=======
  const handleReviewFlagged = async (studentId: string, action: 'APPROVE' | 'MARK_ABSENT') => {
    if (!selectedSessionId || reviewingStudentId) return;
    try {
      setReviewingStudentId(studentId);
      const res = await api.reviewFlaggedAttendance(selectedSessionId, studentId, action);
      if (res.success) {
        showToast(res.message, action === 'APPROVE' ? 'success' : 'info');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        await fetchSessionDetail(selectedSessionId);
        await fetchSessions();
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr(
            "Failed to review check-in.",
            "បរាជ័យក្នុងការត្រួតពិនិត្យវត្តមាន។",
          ),
        "error",
      );
=======
      showToast(err.message || tr('Failed to review check-in.', 'បរាជ័យក្នុងការត្រួតពិនិត្យវត្តមាន។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setReviewingStudentId(null);
    }
  };

  const handleOpenEditSession = (s: SessionItem) => {
    setEditingSession(s);
<<<<<<< HEAD
    setEditTopic(s.topic || "");
    setEditLectureNumber(s.lectureNumber || "");
    setEditRoom(s.room || "");
    setEditCheckinOpen(s.checkinOpenTime || s.startTime || "");
    setEditCheckinClose(s.checkinCloseTime || s.endTime || "");
    setEditGpsMode(s.gpsCheckMode || "OFF");
    setEditGpsLat(s.gpsLat != null ? String(s.gpsLat) : "");
    setEditGpsLng(s.gpsLng != null ? String(s.gpsLng) : "");
=======
    setEditTopic(s.topic || '');
    setEditLectureNumber(s.lectureNumber || '');
    setEditRoom(s.room || '');
    setEditCheckinOpen(s.checkinOpenTime || s.startTime || '');
    setEditCheckinClose(s.checkinCloseTime || s.endTime || '');
    setEditGpsMode(s.gpsCheckMode || 'OFF');
    setEditGpsLat(s.gpsLat != null ? String(s.gpsLat) : '');
    setEditGpsLng(s.gpsLng != null ? String(s.gpsLng) : '');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    setEditGpsRadius(s.gpsRadiusMeters || 200);
  };

  const handleSaveEditSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSession) return;
<<<<<<< HEAD
    if (
      editCheckinOpen &&
      editCheckinClose &&
      editCheckinOpen >= editCheckinClose
    ) {
      showToast(
        tr(
          "Check-in close time must be later than check-in open time.",
          "ម៉ោងបិទការស្កេនត្រូវតែក្រោយម៉ោងបើកការស្កេន។",
        ),
        "error",
=======
    if (editCheckinOpen && editCheckinClose && editCheckinOpen >= editCheckinClose) {
      showToast(
        tr(
          'Check-in close time must be later than check-in open time.',
          'ម៉ោងបិទការស្កេនត្រូវតែក្រោយម៉ោងបើកការស្កេន។'
        ),
        'error'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      );
      return;
    }
    try {
      setIsUpdatingSession(true);
      const res = await api.updateSession(editingSession.id, {
        topic: editTopic.trim(),
        lectureNumber: editLectureNumber.trim() || undefined,
        room: editRoom.trim() || undefined,
        checkinOpenTime: editCheckinOpen || undefined,
        checkinCloseTime: editCheckinClose || undefined,
        gpsCheckMode: editGpsMode,
<<<<<<< HEAD
        gpsLat:
          editGpsMode !== "OFF" && editGpsLat.trim() !== ""
            ? Number(editGpsLat)
            : null,
        gpsLng:
          editGpsMode !== "OFF" && editGpsLng.trim() !== ""
            ? Number(editGpsLng)
            : null,
        gpsRadiusMeters: editGpsRadius,
      });
      if (res.success) {
        showToast(
          tr(
            "Session updated successfully.",
            "បានធ្វើបច្ចុប្បន្នភាពវគ្គសិក្សាដោយជោគជ័យ។",
          ),
          "success",
        );
=======
        gpsLat: editGpsMode !== 'OFF' && editGpsLat.trim() !== '' ? Number(editGpsLat) : null,
        gpsLng: editGpsMode !== 'OFF' && editGpsLng.trim() !== '' ? Number(editGpsLng) : null,
        gpsRadiusMeters: editGpsRadius,
      });
      if (res.success) {
        showToast(tr('Session updated successfully.', 'បានធ្វើបច្ចុប្បន្នភាពវគ្គសិក្សាដោយជោគជ័យ។'), 'success');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        setEditingSession(null);
        await fetchSessions();
        if (selectedSessionId === editingSession.id) {
          await fetchSessionDetail(editingSession.id);
        }
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr(
            "Failed to update session.",
            "បរាជ័យក្នុងការធ្វើបច្ចុប្បន្នភាពវគ្គសិក្សា។",
          ),
        "error",
      );
=======
      showToast(err.message || tr('Failed to update session.', 'បរាជ័យក្នុងការធ្វើបច្ចុប្បន្នភាពវគ្គសិក្សា។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsUpdatingSession(false);
    }
  };

  const handleToggleAutoSyncLinked = async () => {
    if (!sessionDetail || !selectedSessionId || isTogglingSync) return;
    const nextVal = !sessionDetail.session.autoSyncLinkedSessions;
    try {
      setIsTogglingSync(true);
      const res = await api.updateSession(selectedSessionId, {
        autoSyncLinkedSessions: nextVal,
        syncExistingPresent: nextVal,
      });
      if (res.success) {
        await fetchSessionDetail(selectedSessionId);
        await fetchSessions();
        if (nextVal) {
          const extra =
            res.syncedCount && res.syncedCount > 0
<<<<<<< HEAD
              ? tr(
                  ` (${res.syncedCount} synced)`,
                  ` (បានធ្វើសមកាលកម្ម ${res.syncedCount} នាក់)`,
                )
              : "";
          showToast(
            tr(
              "1 QR scan now marks both P1 & P2 Present (Pr).",
              "ស្កេន QR ១ ដងឥឡូវកត់ត្រាទាំង P1 និង P2 ជាវត្តមាន (Pr)។",
            ) + extra,
            "success",
          );
        } else {
          showToast(
            tr(
              "Dual-period auto-mark disabled. Students scan per session.",
              "បានបិទការកត់ត្រា P1 & P2 ស្វ័យប្រវត្តិ។",
            ),
            "info",
=======
              ? tr(` (${res.syncedCount} synced)`, ` (បានធ្វើសមកាលកម្ម ${res.syncedCount} នាក់)`)
              : '';
          showToast(
            tr('1 QR scan now marks both P1 & P2 Present (Pr).', 'ស្កេន QR ១ ដងឥឡូវកត់ត្រាទាំង P1 និង P2 ជាវត្តមាន (Pr)។') + extra,
            'success'
          );
        } else {
          showToast(
            tr('Dual-period auto-mark disabled. Students scan per session.', 'បានបិទការកត់ត្រា P1 & P2 ស្វ័យប្រវត្តិ។'),
            'info'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
          );
        }
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to update sync setting.", "មិនអាចកែប្រែការកំណត់បានទេ។"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to update sync setting.', 'មិនអាចកែប្រែការកំណត់បានទេ។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsTogglingSync(false);
    }
  };

<<<<<<< HEAD
  const handleConfirmCopyToLinked = async () => {
    if (!selectedSessionId || !copyTargetSession || isCopyingToLinked) return;
    try {
      setIsCopyingToLinked(true);
      const res = await api.copyAttendanceToLinked(selectedSessionId, {
        targetSessionId: copyTargetSession.id,
      });
      if (res.success) {
        showToast(res.message, res.copiedCount > 0 ? "success" : "info");
        setCopyTargetSession(null);
        await fetchSessionDetail(selectedSessionId);
        await fetchSessions();
      }
    } catch (err: any) {
      showToast(
        err.message ||
          tr(
            "Failed to copy attendance to linked session.",
            "មិនអាចចម្លងវត្តមានទៅវគ្គគូបានទេ។",
          ),
        "error",
      );
    } finally {
      setIsCopyingToLinked(false);
    }
  };

=======
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const handleConfirmDeleteSession = async () => {
    if (!sessionToDelete) return;
    try {
      setIsDeletingSession(true);
      const res = await api.deleteSession(sessionToDelete.id);
      if (res.success) {
<<<<<<< HEAD
        showToast(
          res.message ||
            tr("Session deleted successfully.", "បានលុបវគ្គសិក្សាដោយជោគជ័យ។"),
          "success",
        );
=======
        showToast(res.message || tr('Session deleted successfully.', 'បានលុបវគ្គសិក្សាដោយជោគជ័យ។'), 'success');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        if (selectedSessionId === sessionToDelete.id) {
          setSelectedSessionId(null);
        }
        setSessionToDelete(null);
        await fetchSessions();
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to delete session.", "បរាជ័យក្នុងការលុបវគ្គសិក្សា។"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to delete session.', 'បរាជ័យក្នុងការលុបវគ្គសិក្សា។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsDeletingSession(false);
    }
  };

  const handleOpenCancelActiveSession = (s: SessionItem) => {
<<<<<<< HEAD
    const lecturerLabel =
      s.lecturer && s.lecturer !== "N/A" && s.lecturer !== "TBA"
        ? s.lecturer
        : tr("Lecturer", "សាស្ត្រាចារ្យ");
    setSessionToCancel(s);
    setCancelModalReason(
      `${lecturerLabel} took leave (សុំច្បាប់មិនបានមកបង្រៀន)`,
    );
=======
    const lecturerLabel = s.lecturer && s.lecturer !== 'N/A' && s.lecturer !== 'TBA' ? s.lecturer : tr('Lecturer', 'សាស្ត្រាចារ្យ');
    setSessionToCancel(s);
    setCancelModalReason(`${lecturerLabel} took leave (សុំច្បាប់មិនបានមកបង្រៀន)`);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  };

  const handleConfirmCancelSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionToCancel || isCancellingSession) return;
    try {
      setIsCancellingSession(true);
      const res = await api.cancelSession(sessionToCancel.id, {
<<<<<<< HEAD
        reason: cancelModalReason.trim() || "Lecturer on leave (No class)",
=======
        reason: cancelModalReason.trim() || 'Lecturer on leave (No class)',
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        cancelLinked: true,
        postAnnouncement: true,
      });
      if (res.success) {
<<<<<<< HEAD
        showToast(
          res.message ||
            tr(
              "Session marked as Cancelled / No Class.",
              "បានកត់ត្រាវគ្គថាផ្អាកការបង្រៀន។",
            ),
          "success",
        );
=======
        showToast(res.message || tr('Session marked as Cancelled / No Class.', 'បានកត់ត្រាវគ្គថាផ្អាកការបង្រៀន។'), 'success');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        const cancelledId = sessionToCancel.id;
        setSessionToCancel(null);
        await fetchSessions();
        if (selectedSessionId === cancelledId) {
          await fetchSessionDetail(cancelledId);
        }
      }
    } catch (err: any) {
<<<<<<< HEAD
      showToast(
        err.message ||
          tr("Failed to cancel session.", "បរាជ័យក្នុងការផ្អាកវគ្គសិក្សា។"),
        "error",
      );
=======
      showToast(err.message || tr('Failed to cancel session.', 'បរាជ័យក្នុងការផ្អាកវគ្គសិក្សា។'), 'error');
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    } finally {
      setIsCancellingSession(false);
    }
  };

  const handleRestoreSession = async (s: SessionItem) => {
    if (restoringSessionId) return;
    try {
      setRestoringSessionId(s.id);
      const res = await api.restoreSession(s.id, {
        restoreLinked: true,
        removeCancellationAnnouncement: true,
      });
      if (res.success) {
        showToast(
<<<<<<< HEAD
          res.message ||
            tr(
              "Session restored and QR check-in is now active!",
              "បានស្ដារវគ្គសិក្សា និងបើក QR ឡើងវិញដោយជោគជ័យ!",
            ),
          "success",
=======
          res.message || tr('Session restored and QR check-in is now active!', 'បានស្ដារវគ្គសិក្សា និងបើក QR ឡើងវិញដោយជោគជ័យ!'),
          'success'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        );
        await fetchSessions();
        if (selectedSessionId === s.id) {
          await fetchSessionDetail(s.id);
        }
        setProjectorSessionId(s.id);
      }
    } catch (err: any) {
      showToast(
<<<<<<< HEAD
        err.message ||
          tr(
            "Failed to restore cancelled session.",
            "បរាជ័យក្នុងការស្ដារវគ្គសិក្សាដែលបានផ្អាក។",
          ),
        "error",
=======
        err.message || tr('Failed to restore cancelled session.', 'បរាជ័យក្នុងការស្ដារវគ្គសិក្សាដែលបានផ្អាក។'),
        'error'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      );
    } finally {
      setRestoringSessionId(null);
    }
  };

  const filteredSessions = sessions.filter((s) => {
<<<<<<< HEAD
    if (filterStatus === "ACTIVE") return s.status === "ACTIVE";
    if (filterStatus === "CLOSED") return s.status === "CLOSED";
    if (filterStatus === "CANCELLED") return s.status === "CANCELLED";
=======
    if (filterStatus === 'ACTIVE') return s.status === 'ACTIVE';
    if (filterStatus === 'CLOSED') return s.status === 'CLOSED';
    if (filterStatus === 'CANCELLED') return s.status === 'CANCELLED';
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    return true;
  });

  // Roster filtering in detail view by search and status tab
  const filteredRoster = (sessionDetail?.roster || []).filter((r) => {
    const q = rosterSearch.toLowerCase();
    const matchesSearch =
      r.name.toLowerCase().includes(q) ||
<<<<<<< HEAD
      (r.studentCode || "").toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q);

    const matchesStatus =
      rosterStatusFilter === "ALL"
        ? true
        : rosterStatusFilter === "FLAGGED"
          ? r.reviewStatus === "FLAGGED"
          : rosterStatusFilter === "UNMARKED"
            ? r.status === "UNMARKED" && !r.isBeforeJoinDate
            : r.status === rosterStatusFilter;
=======
      (r.studentCode || '').toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q);

    const matchesStatus =
      rosterStatusFilter === 'ALL'
        ? true
        : rosterStatusFilter === 'FLAGGED'
        ? r.reviewStatus === 'FLAGGED'
        : rosterStatusFilter === 'UNMARKED'
        ? r.status === 'UNMARKED' && !r.isBeforeJoinDate
        : r.status === rosterStatusFilter;
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Detail View of a specific session */}
      {selectedSessionId && sessionDetail ? (
        <div className="space-y-6">
          {/* Header & Back Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#263247]">
            <div className="flex items-center gap-3.5">
              <button
                onClick={() => {
                  setSelectedSessionId(null);
                  if (onClearInitialSession) onClearInitialSession();
                }}
                className="p-2 rounded-xl bg-[#1E293B] border border-[#263247] text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#263247] transition-colors cursor-pointer"
<<<<<<< HEAD
                title={tr("Back to Sessions List", "ត្រឡប់ទៅបញ្ជីវគ្គសិក្សា")}
=======
                title={tr('Back to Sessions List', 'ត្រឡប់ទៅបញ្ជីវគ្គសិក្សា')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#94A3B8]">
<<<<<<< HEAD
                    {sessionDetail.session.sessionDate} ·{" "}
                    {sessionDetail.session.startTime} -{" "}
                    {sessionDetail.session.endTime}
                  </span>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      sessionDetail.session.status === "ACTIVE"
                        ? "bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30"
                        : sessionDetail.session.status === "CANCELLED"
                          ? "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30"
                          : "bg-[#1E293B] text-[#94A3B8] border border-[#263247]"
                    }`}
                  >
                    {sessionDetail.session.status === "ACTIVE"
                      ? tr("ACTIVE", "សកម្ម")
                      : sessionDetail.session.status === "CANCELLED"
                        ? tr("NO CLASS", "ផ្អាកការបង្រៀន")
                        : tr("CLOSED", "បានបិទ")}
                  </span>
                </div>
                <h1 className="text-xl font-bold text-[#F8FAFC] tracking-tight mt-0.5">
                  {sessionDetail.session.subjectCode} ·{" "}
                  {sessionDetail.session.subjectName}
                </h1>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  {tr("Topic:", "ប្រធានបទ៖")}{" "}
                  <span className="text-[#F8FAFC]">
                    {sessionDetail.session.topic}
                  </span>{" "}
                  · {tr("Lecturer:", "សាស្ត្រាចារ្យ៖")}{" "}
                  <span className="text-[#F8FAFC]">
                    {sessionDetail.session.lecturer}
                  </span>{" "}
                  · {tr("Room:", "បន្ទប់៖")}{" "}
                  <span className="text-[#F8FAFC]">
                    {sessionDetail.session.room}
                  </span>
                  {sessionDetail.session.secretCode &&
                    sessionDetail.session.status === "ACTIVE" && (
                      <span className="ml-2 font-mono font-bold text-[#00C896] bg-[#07090D] px-2 py-0.5 rounded border border-[#263247]">
                        {tr("Secret Code:", "លេខកូដសម្ងាត់៖")}{" "}
                        {sessionDetail.session.secretCode}
                      </span>
                    )}
=======
                    {sessionDetail.session.sessionDate} · {sessionDetail.session.startTime} - {sessionDetail.session.endTime}
                  </span>
                  <span
                    className={`inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      sessionDetail.session.status === 'ACTIVE'
                        ? 'bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30'
                        : sessionDetail.session.status === 'CANCELLED'
                        ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                        : 'bg-[#1E293B] text-[#94A3B8] border border-[#263247]'
                    }`}
                  >
                    {sessionDetail.session.status === 'ACTIVE'
                      ? tr('ACTIVE', 'សកម្ម')
                      : sessionDetail.session.status === 'CANCELLED'
                      ? tr('NO CLASS', 'ផ្អាកការបង្រៀន')
                      : tr('CLOSED', 'បានបិទ')}
                  </span>
                </div>
                <h1 className="text-xl font-bold text-[#F8FAFC] tracking-tight mt-0.5">
                  {sessionDetail.session.subjectCode} · {sessionDetail.session.subjectName}
                </h1>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  {tr('Topic:', 'ប្រធានបទ៖')} <span className="text-[#F8FAFC]">{sessionDetail.session.topic}</span> ·{' '}
                  {tr('Lecturer:', 'សាស្ត្រាចារ្យ៖')} <span className="text-[#F8FAFC]">{sessionDetail.session.lecturer}</span> ·{' '}
                  {tr('Room:', 'បន្ទប់៖')} <span className="text-[#F8FAFC]">{sessionDetail.session.room}</span>
                  {sessionDetail.session.secretCode && sessionDetail.session.status === 'ACTIVE' && (
                    <span className="ml-2 font-mono font-bold text-[#00C896] bg-[#07090D] px-2 py-0.5 rounded border border-[#263247]">
                      {tr('Secret Code:', 'លេខកូដសម្ងាត់៖')} {sessionDetail.session.secretCode}
                    </span>
                  )}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                    <ShieldCheck className="w-3 h-3" />
<<<<<<< HEAD
                    {tr("1-Device Lock: ON", "ចាក់សោ ១ ឧបករណ៍៖ បើក")}
=======
                    {tr('1-Device Lock: ON', 'ចាក់សោ ១ ឧបករណ៍៖ បើក')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                      sessionDetail.session.gpsCheckEnabled
<<<<<<< HEAD
                        ? sessionDetail.session.gpsCheckMode === "STRICT"
                          ? "bg-[#3B82F6]/15 text-[#93C5FD] border-[#3B82F6]/40"
                          : "bg-[#F59E0B]/15 text-[#FDE68A] border-[#F59E0B]/40"
                        : "bg-[#1E293B] text-[#94A3B8] border-[#263247]"
                    }`}
                    onClick={
                      !isSubMonitorMode
                        ? () => handleOpenEditSession(sessionDetail.session)
                        : undefined
                    }
                    role={!isSubMonitorMode ? "button" : undefined}
=======
                        ? sessionDetail.session.gpsCheckMode === 'STRICT'
                          ? 'bg-[#3B82F6]/15 text-[#93C5FD] border-[#3B82F6]/40'
                          : 'bg-[#F59E0B]/15 text-[#FDE68A] border-[#F59E0B]/40'
                        : 'bg-[#1E293B] text-[#94A3B8] border-[#263247]'
                    }`}
                    onClick={!isSubMonitorMode ? () => handleOpenEditSession(sessionDetail.session) : undefined}
                    role={!isSubMonitorMode ? 'button' : undefined}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  >
                    <MapPin className="w-3 h-3" />
                    {sessionDetail.session.gpsCheckEnabled
                      ? tr(
<<<<<<< HEAD
                          `GPS: ${sessionDetail.session.gpsCheckMode === "STRICT" ? "Strict" : "Flag"} (${sessionDetail.session.gpsRadiusMeters || 200}m)`,
                          `GPS៖ ${sessionDetail.session.gpsCheckMode === "STRICT" ? "តឹងរ៉ឹង" : "ដាក់សញ្ញា"} (${sessionDetail.session.gpsRadiusMeters || 200}m)`,
                        )
                      : tr("GPS: Off", "GPS៖ បិទ")}
=======
                          `GPS: ${sessionDetail.session.gpsCheckMode === 'STRICT' ? 'Strict' : 'Flag'} (${sessionDetail.session.gpsRadiusMeters || 200}m)`,
                          `GPS៖ ${sessionDetail.session.gpsCheckMode === 'STRICT' ? 'តឹងរ៉ឹង' : 'ដាក់សញ្ញា'} (${sessionDetail.session.gpsRadiusMeters || 200}m)`
                        )
                      : tr('GPS: Off', 'GPS៖ បិទ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
<<<<<<< HEAD
              {sessionDetail.session.status === "CANCELLED" ? (
=======
              {sessionDetail.session.status === 'CANCELLED' ? (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                !isSubMonitorMode && (
                  <Button
                    variant="accent"
                    size="sm"
                    isLoading={restoringSessionId === sessionDetail.session.id}
                    onClick={() => handleRestoreSession(sessionDetail.session)}
                    leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  >
<<<<<<< HEAD
                    {tr("Restore & Start QR", "ស្ដារ និងបើក QR")}
=======
                    {tr('Restore & Start QR', 'ស្ដារ និងបើក QR')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </Button>
                )
              ) : (
                <Button
                  variant="accent"
                  size="sm"
                  onClick={() => setProjectorSessionId(selectedSessionId)}
                  leftIcon={<QrCode className="w-3.5 h-3.5" />}
                >
<<<<<<< HEAD
                  {tr("Projector QR", "QR អេក្រង់បញ្ចាំង")}
=======
                  {tr('Projector QR', 'QR អេក្រង់បញ្ចាំង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              )}

              {!isSubMonitorMode && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleOpenEditSession(sessionDetail.session)}
                  leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                >
<<<<<<< HEAD
                  {tr("Edit", "កែប្រែ")}
                </Button>
              )}

              {!isSubMonitorMode &&
                sessionDetail.session.status === "ACTIVE" && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      handleOpenCancelActiveSession(sessionDetail.session)
                    }
                    leftIcon={<CalendarOff className="w-3.5 h-3.5" />}
                  >
                    {tr("Lecturer Leave", "សាស្ត្រាចារ្យសុំច្បាប់")}
                  </Button>
                )}
=======
                  {tr('Edit', 'កែប្រែ')}
                </Button>
              )}

              {!isSubMonitorMode && sessionDetail.session.status === 'ACTIVE' && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleOpenCancelActiveSession(sessionDetail.session)}
                  leftIcon={<CalendarOff className="w-3.5 h-3.5" />}
                >
                  {tr('Lecturer Leave', 'សាស្ត្រាចារ្យសុំច្បាប់')}
                </Button>
              )}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

              {!isSubMonitorMode && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setSessionToDelete(sessionDetail.session)}
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                >
<<<<<<< HEAD
                  {tr("Delete", "លុប")}
                </Button>
              )}

              {sessionDetail.session.status === "ACTIVE" && (
=======
                  {tr('Delete', 'លុប')}
                </Button>
              )}

              {sessionDetail.session.status === 'ACTIVE' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleFinalize(selectedSessionId)}
                  leftIcon={<CheckCircle className="w-3.5 h-3.5" />}
                >
<<<<<<< HEAD
                  {tr("Finalize", "បញ្ចប់វគ្គ")}
=======
                  {tr('Finalize', 'បញ្ចប់វគ្គ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              )}
            </div>
          </div>

<<<<<<< HEAD
          {sessionDetail.session.status === "CANCELLED" && (
=======
          {sessionDetail.session.status === 'CANCELLED' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
            <div className="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-[#FDE68A]">
              <div className="flex items-start gap-3">
                <CalendarOff className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-[#F59E0B]">
<<<<<<< HEAD
                    {tr(
                      "Class Cancelled / No Class Today",
                      "ផ្អាកការបង្រៀន / គ្មានម៉ោងរៀន",
                    )}
                  </div>
                  <p className="text-[#FDE68A]/90">
                    {sessionDetail.session.cancellationReason ||
                      tr("Lecturer on leave.", "សាស្ត្រាចារ្យសុំច្បាប់។")}{" "}
                    {tr(
                      "This session is excluded from Conducted Sessions, student attendance percentages, and PDF/Excel reports.",
                      "វគ្គនេះមិនត្រូវបានរាប់បញ្ចូលក្នុងអត្រាវត្តមាននិស្សិត និងរបាយការណ៍ PDF/Excel ទេ។",
=======
                    {tr('Class Cancelled / No Class Today', 'ផ្អាកការបង្រៀន / គ្មានម៉ោងរៀន')}
                  </div>
                  <p className="text-[#FDE68A]/90">
                    {sessionDetail.session.cancellationReason || tr('Lecturer on leave.', 'សាស្ត្រាចារ្យសុំច្បាប់។')}{' '}
                    {tr(
                      'This session is excluded from Conducted Sessions, student attendance percentages, and PDF/Excel reports.',
                      'វគ្គនេះមិនត្រូវបានរាប់បញ្ចូលក្នុងអត្រាវត្តមាននិស្សិត និងរបាយការណ៍ PDF/Excel ទេ។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    )}
                  </p>
                  {sessionDetail.session.makeUpSession && (
                    <div className="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#93C5FD]">
                      <Link2 className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>
<<<<<<< HEAD
                        {tr("Make-Up Scheduled:", "បានកំណត់ម៉ោងសង៖")}{" "}
                        {sessionDetail.session.makeUpSession.sessionDate} ·{" "}
                        {sessionDetail.session.makeUpSession.startTime}–
                        {sessionDetail.session.makeUpSession.endTime} ·{" "}
                        {sessionDetail.session.makeUpSession.room}
=======
                        {tr('Make-Up Scheduled:', 'បានកំណត់ម៉ោងសង៖')}{' '}
                        {sessionDetail.session.makeUpSession.sessionDate} · {sessionDetail.session.makeUpSession.startTime}–{sessionDetail.session.makeUpSession.endTime} · {sessionDetail.session.makeUpSession.room}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {sessionDetail.session.makeUpSession ? (
                  <Button
                    variant="secondary"
                    size="xs"
<<<<<<< HEAD
                    onClick={() =>
                      setSelectedSessionId(
                        sessionDetail.session.makeUpSession!.id,
                      )
                    }
                    leftIcon={<Link2 className="w-3.5 h-3.5" />}
                  >
                    {tr("View Make-Up", "មើលម៉ោងសង")}
=======
                    onClick={() => setSelectedSessionId(sessionDetail.session.makeUpSession!.id)}
                    leftIcon={<Link2 className="w-3.5 h-3.5" />}
                  >
                    {tr('View Make-Up', 'មើលម៉ោងសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </Button>
                ) : !isSubMonitorMode ? (
                  <>
                    <Button
                      variant="primary"
                      size="xs"
                      onClick={() => setMakeUpTarget(sessionDetail.session)}
                      leftIcon={<CalendarPlus className="w-3.5 h-3.5" />}
                    >
<<<<<<< HEAD
                      {tr("Schedule Make-Up Class", "កំណត់ម៉ោងបង្រៀនសង")}
=======
                      {tr('Schedule Make-Up Class', 'កំណត់ម៉ោងបង្រៀនសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    </Button>
                    <Button
                      variant="accent"
                      size="xs"
<<<<<<< HEAD
                      isLoading={
                        restoringSessionId === sessionDetail.session.id
                      }
                      onClick={() =>
                        handleRestoreSession(sessionDetail.session)
                      }
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                    >
                      {tr("Restore & Start QR", "ស្ដារ និងបើក QR")}
=======
                      isLoading={restoringSessionId === sessionDetail.session.id}
                      onClick={() => handleRestoreSession(sessionDetail.session)}
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                    >
                      {tr('Restore & Start QR', 'ស្ដារ និងបើក QR')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    </Button>
                  </>
                ) : null}
              </div>
            </div>
          )}

          {sessionDetail.session.isMakeUp && (
            <div className="p-3.5 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <CalendarPlus className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#93C5FD]">
<<<<<<< HEAD
                    {tr("Make-Up Class", "ម៉ោងបង្រៀនសង")}
=======
                    {tr('Make-Up Class', 'ម៉ោងបង្រៀនសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </span>
                  <span className="text-[#CBD5E1] ml-1.5">
                    {sessionDetail.session.makeUpForDate
                      ? tr(
                          `Replacement for missed lecture on ${sessionDetail.session.makeUpForDate}.`,
<<<<<<< HEAD
                          `បង្រៀនសងជំនួសម៉ោងដែលបានផ្អាកនៅថ្ងៃទី ${sessionDetail.session.makeUpForDate}។`,
                        )
                      : tr("Linked replacement lecture.", "ម៉ោងបង្រៀនសង។")}
=======
                          `បង្រៀនសងជំនួសម៉ោងដែលបានផ្អាកនៅថ្ងៃទី ${sessionDetail.session.makeUpForDate}។`
                        )
                      : tr('Linked replacement lecture.', 'ម៉ោងបង្រៀនសង។')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </span>
                </div>
              </div>
              {sessionDetail.session.makeUpForSession && (
                <Button
                  variant="secondary"
                  size="xs"
<<<<<<< HEAD
                  onClick={() =>
                    setSelectedSessionId(
                      sessionDetail.session.makeUpForSession!.id,
                    )
                  }
                  leftIcon={<Link2 className="w-3.5 h-3.5" />}
                  className="shrink-0"
                >
                  {tr("View Missed Class", "មើលម៉ោងដែលផ្អាក")}
=======
                  onClick={() => setSelectedSessionId(sessionDetail.session.makeUpForSession!.id)}
                  leftIcon={<Link2 className="w-3.5 h-3.5" />}
                  className="shrink-0"
                >
                  {tr('View Missed Class', 'មើលម៉ោងដែលផ្អាក')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              )}
            </div>
          )}

          {/* Blocked Proxy Attempts Alert Panel */}
<<<<<<< HEAD
          {sessionDetail.blockedAttempts &&
            sessionDetail.blockedAttempts.length > 0 && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>
                    {tr(
                      `Blocked Proxy Attempts (${sessionDetail.blockedAttempts.length})`,
                      `ការព្យាយាមស្កេនជំនួសដែលបានទប់ស្កាត់ (${sessionDetail.blockedAttempts.length})`,
                    )}
                  </span>
                </div>
                <div className="divide-y divide-rose-500/20">
                  {sessionDetail.blockedAttempts.slice(0, 5).map((attempt) => (
                    <div
                      key={attempt.id}
                      className="py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]"
                    >
                      <div className="text-[#F8FAFC]">
                        <span className="font-semibold">
                          {attempt.studentName}
                        </span>
                        <span className="text-rose-300/90 ml-2">
                          {attempt.reason}
                        </span>
                      </div>
                      <span className="text-[#94A3B8] font-mono shrink-0">
                        {new Date(attempt.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Linked P1 & P2 Banner & Toggle */}
          {sessionDetail.linkedSessions &&
            sessionDetail.linkedSessions.length > 0 && (
              <div className="p-4 bg-[#0D1424] rounded-xl border border-[#3B82F6]/35 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#F8FAFC]">
                      {tr(
                        "Paired P1 & P2 Lecture Sessions",
                        "វគ្គសិក្សា P1 & P2 ភ្ជាប់គ្នា",
                      )}
                    </span>
                    {sessionDetail.session.lectureNumber && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#3B82F6]/20 text-[#93C5FD] border border-[#3B82F6]/40">
                        {tr("Viewing:", "កំពុងមើល៖")}{" "}
                        {sessionDetail.session.lectureNumber}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#94A3B8]">
                    {sessionDetail.session.autoSyncLinkedSessions
                      ? tr(
                          "1 QR scan marks both P1 & P2 Present (Pr). Click any student status badge in P2 to override to A or P if they leave at break.",
                          "ស្កេន QR ១ ដងកត់ទាំង P1 និង P2 ជាវត្តមាន (Pr)។ អ្នកអាចកែស្ថានភាពក្នុង P2 ទៅជា A ឬ P បានគ្រប់ពេល។",
                        )
                      : tr(
                          "Auto-sync is OFF — students must check in separately for P1 and P2.",
                          "ការកត់ត្រាស្វ័យប្រវត្តិត្រូវបានបិទ — និស្សិតត្រូវស្កេនដាច់ដោយឡែកសម្រាប់ P1 និង P2។",
                        )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {sessionDetail.session.status === "ACTIVE" && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={Boolean(
                        sessionDetail.session.autoSyncLinkedSessions,
                      )}
                      disabled={isTogglingSync}
                      onClick={handleToggleAutoSyncLinked}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        sessionDetail.session.autoSyncLinkedSessions
                          ? "bg-[#00C896]/15 border-[#00C896]/40 text-[#00C896]"
                          : "bg-[#1E293B] border-[#263247] text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      <span
                        className={`w-7 h-4 rounded-full relative transition-colors ${
                          sessionDetail.session.autoSyncLinkedSessions
                            ? "bg-[#00C896]"
                            : "bg-[#263247]"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${
                            sessionDetail.session.autoSyncLinkedSessions
                              ? "left-3.5"
                              : "left-0.5"
                          }`}
                        />
                      </span>
                      <span>
                        {tr(
                          "1 Scan marks both P1 & P2 Present",
                          "ស្កេន ១ ដងកត់ទាំង P1 & P2",
                        )}
                      </span>
                    </button>
                  )}

                  {sessionDetail.linkedSessions.map((ls) => {
                    const sourceLabel =
                      sessionDetail.session.lectureNumber ||
                      tr("Source", "វគ្គនេះ");
                    const targetLabel =
                      ls.lectureNumber || tr("Partner", "វគ្គគូ");
                    const canCopy =
                      sessionDetail.session.status !== "CANCELLED" &&
                      ls.status !== "CANCELLED";
                    return (
                      <React.Fragment key={ls.id}>
                        {canCopy && (
                          <Button
                            variant="primary"
                            size="xs"
                            leftIcon={<Copy className="w-3.5 h-3.5" />}
                            onClick={() =>
                              setCopyTargetSession({
                                id: ls.id,
                                lectureNumber: targetLabel,
                                startTime: ls.startTime,
                                endTime: ls.endTime,
                              })
                            }
                          >
                            {tr(
                              `Copy ${sourceLabel} → ${targetLabel}`,
                              `ចម្លង ${sourceLabel} → ${targetLabel}`,
                            )}
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => setSelectedSessionId(ls.id)}
                        >
                          {tr(
                            `Switch to ${targetLabel} (${ls.startTime}-${ls.endTime})`,
                            `ប្តូរទៅ ${targetLabel} (${ls.startTime}-${ls.endTime})`,
                          )}
                        </Button>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}
=======
          {sessionDetail.blockedAttempts && sessionDetail.blockedAttempts.length > 0 && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  {tr(
                    `Blocked Proxy Attempts (${sessionDetail.blockedAttempts.length})`,
                    `ការព្យាយាមស្កេនជំនួសដែលបានទប់ស្កាត់ (${sessionDetail.blockedAttempts.length})`
                  )}
                </span>
              </div>
              <div className="divide-y divide-rose-500/20">
                {sessionDetail.blockedAttempts.slice(0, 5).map((attempt) => (
                  <div key={attempt.id} className="py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
                    <div className="text-[#F8FAFC]">
                      <span className="font-semibold">{attempt.studentName}</span>
                      <span className="text-rose-300/90 ml-2">{attempt.reason}</span>
                    </div>
                    <span className="text-[#94A3B8] font-mono shrink-0">
                      {new Date(attempt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Linked P1 & P2 Banner & Toggle */}
          {sessionDetail.linkedSessions && sessionDetail.linkedSessions.length > 0 && (
            <div className="p-4 bg-[#0D1424] rounded-xl border border-[#3B82F6]/35 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#F8FAFC]">
                    {tr('Paired P1 & P2 Lecture Sessions', 'វគ្គសិក្សា P1 & P2 ភ្ជាប់គ្នា')}
                  </span>
                  {sessionDetail.session.lectureNumber && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#3B82F6]/20 text-[#93C5FD] border border-[#3B82F6]/40">
                      {tr('Viewing:', 'កំពុងមើល៖')} {sessionDetail.session.lectureNumber}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#94A3B8]">
                  {sessionDetail.session.autoSyncLinkedSessions
                    ? tr(
                        '1 QR scan marks both P1 & P2 Present (Pr). Click any student status badge in P2 to override to A or P if they leave at break.',
                        'ស្កេន QR ១ ដងកត់ទាំង P1 និង P2 ជាវត្តមាន (Pr)។ អ្នកអាចកែស្ថានភាពក្នុង P2 ទៅជា A ឬ P បានគ្រប់ពេល។'
                      )
                    : tr(
                        'Auto-sync is OFF — students must check in separately for P1 and P2.',
                        'ការកត់ត្រាស្វ័យប្រវត្តិត្រូវបានបិទ — និស្សិតត្រូវស្កេនដាច់ដោយឡែកសម្រាប់ P1 និង P2។'
                      )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {sessionDetail.session.status === 'ACTIVE' && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(sessionDetail.session.autoSyncLinkedSessions)}
                    disabled={isTogglingSync}
                    onClick={handleToggleAutoSyncLinked}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      sessionDetail.session.autoSyncLinkedSessions
                        ? 'bg-[#00C896]/15 border-[#00C896]/40 text-[#00C896]'
                        : 'bg-[#1E293B] border-[#263247] text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span
                      className={`w-7 h-4 rounded-full relative transition-colors ${
                        sessionDetail.session.autoSyncLinkedSessions ? 'bg-[#00C896]' : 'bg-[#263247]'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${
                          sessionDetail.session.autoSyncLinkedSessions ? 'left-3.5' : 'left-0.5'
                        }`}
                      />
                    </span>
                    <span>{tr('1 Scan marks both P1 & P2 Present', 'ស្កេន ១ ដងកត់ទាំង P1 & P2')}</span>
                  </button>
                )}

                {sessionDetail.linkedSessions.map((ls) => (
                  <Button
                    key={ls.id}
                    variant="outline"
                    size="xs"
                    onClick={() => setSelectedSessionId(ls.id)}
                  >
                    {tr(`Switch to ${ls.lectureNumber || 'Partner'} (${ls.startTime}-${ls.endTime})`, `ប្តូរទៅ ${ls.lectureNumber || 'វគ្គគូ'} (${ls.startTime}-${ls.endTime})`)}
                  </Button>
                ))}
              </div>
            </div>
          )}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

          {/* Session Summary Counts */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-4 bg-[#0D1424] rounded-xl border border-[#263247]">
              <span className="text-[11px] text-[#94A3B8] uppercase font-semibold">
<<<<<<< HEAD
                {tr("Total Enrolled", "ចុះឈ្មោះសរុប")}
=======
                {tr('Total Enrolled', 'ចុះឈ្មោះសរុប')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </span>
              <div className="text-2xl font-bold font-mono text-[#F8FAFC] tabular-nums mt-1">
                {sessionDetail.summary.totalStudents}
              </div>
              {(sessionDetail.summary.notJoined || 0) > 0 && (
                <div className="text-[10px] text-[#94A3B8] mt-0.5 font-mono">
                  {tr(
                    `${sessionDetail.summary.notJoined} not joined yet`,
<<<<<<< HEAD
                    `${sessionDetail.summary.notJoined} មិនទាន់ចូលរៀន`,
=======
                    `${sessionDetail.summary.notJoined} មិនទាន់ចូលរៀន`
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  )}
                </div>
              )}
            </div>
            <div className="p-4 bg-[#0D1424] rounded-xl border border-[#00C896]/30 bg-[#00C896]/10">
              <span className="text-[11px] text-[#00C896] uppercase font-semibold">
<<<<<<< HEAD
                {tr("Pr · Present", "Pr · វត្តមាន")}
=======
                {tr('Pr · Present', 'Pr · វត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </span>
              <div className="text-2xl font-bold font-mono text-[#00C896] tabular-nums mt-1">
                {sessionDetail.summary.present}
              </div>
            </div>
            <div className="p-4 bg-[#0D1424] rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10">
              <span className="text-[11px] text-[#3B82F6] uppercase font-semibold">
<<<<<<< HEAD
                {tr("P · Permission", "P · សុំច្បាប់")}
=======
                {tr('P · Permission', 'P · សុំច្បាប់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </span>
              <div className="text-2xl font-bold font-mono text-[#3B82F6] tabular-nums mt-1">
                {sessionDetail.summary.permission}
              </div>
            </div>
            <div className="p-4 bg-[#0D1424] rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10">
              <span className="text-[11px] text-[#F59E0B] uppercase font-semibold">
<<<<<<< HEAD
                {tr("E · Excused", "E · លើកលែង")}
=======
                {tr('E · Excused', 'E · លើកលែង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </span>
              <div className="text-2xl font-bold font-mono text-[#F59E0B] tabular-nums mt-1">
                {sessionDetail.summary.excused}
              </div>
            </div>
            <div className="p-4 bg-[#0D1424] rounded-xl border border-rose-500/30 bg-rose-500/10 col-span-2 sm:col-span-1">
              <span className="text-[11px] text-rose-400 uppercase font-semibold">
<<<<<<< HEAD
                {tr("A · Absent", "A · អវត្តមាន")}
=======
                {tr('A · Absent', 'A · អវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </span>
              <div className="text-2xl font-bold font-mono text-rose-400 tabular-nums mt-1">
                {sessionDetail.summary.absent + sessionDetail.summary.unmarked}
              </div>
            </div>
          </div>

          {/* Student Roster Table */}
          <div className="bg-[#0D1424] rounded-2xl border border-[#263247] overflow-hidden shadow-sm">
            <div className="p-4 sm:p-5 border-b border-[#263247] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#F8FAFC]">
<<<<<<< HEAD
                  {tr("Student Attendance Roster", "បញ្ជីវត្តមាននិស្សិត")}
=======
                  {tr('Student Attendance Roster', 'បញ្ជីវត្តមាននិស្សិត')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </h3>
                <p className="text-[11px] text-[#94A3B8] mt-0.5">
                  {tr(
                    "Click any student's status badge to record manual permission, excused note, or override.",
<<<<<<< HEAD
                    "ចុចលើស្លាកស្ថានភាពរបស់និស្សិតណាមួយ ដើម្បីកត់ត្រាការសុំច្បាប់ លើកលែង ឬកែប្រែដោយដៃ។",
=======
                    'ចុចលើស្លាកស្ថានភាពរបស់និស្សិតណាមួយ ដើម្បីកត់ត្រាការសុំច្បាប់ លើកលែង ឬកែប្រែដោយដៃ។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  )}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Status Filter Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#07090D] rounded-xl border border-[#263247]">
                  {(
                    [
<<<<<<< HEAD
                      { key: "ALL", label: tr("All Roster", "បញ្ជីទាំងអស់") },
                      {
                        key: "PRESENT",
                        label: tr("Pr · Present", "Pr · វត្តមាន"),
                      },
                      {
                        key: "PERMISSION",
                        label: tr("P · Permission", "P · សុំច្បាប់"),
                      },
                      {
                        key: "EXCUSED",
                        label: tr("E · Excused", "E · លើកលែង"),
                      },
                      {
                        key: "ABSENT",
                        label: tr("A · Absent", "A · អវត្តមាន"),
                      },
                      {
                        key: "UNMARKED",
                        label: tr("Unmarked", "មិនទាន់កត់ត្រា"),
                      },
                      {
                        key: "FLAGGED",
                        label: tr(
                          `Flagged (${sessionDetail.summary.flagged || 0})`,
                          `គួរសង្ស័យ (${sessionDetail.summary.flagged || 0})`,
=======
                      { key: 'ALL', label: tr('All Roster', 'បញ្ជីទាំងអស់') },
                      { key: 'PRESENT', label: tr('Pr · Present', 'Pr · វត្តមាន') },
                      { key: 'PERMISSION', label: tr('P · Permission', 'P · សុំច្បាប់') },
                      { key: 'EXCUSED', label: tr('E · Excused', 'E · លើកលែង') },
                      { key: 'ABSENT', label: tr('A · Absent', 'A · អវត្តមាន') },
                      { key: 'UNMARKED', label: tr('Unmarked', 'មិនទាន់កត់ត្រា') },
                      {
                        key: 'FLAGGED',
                        label: tr(
                          `Flagged (${sessionDetail.summary.flagged || 0})`,
                          `គួរសង្ស័យ (${sessionDetail.summary.flagged || 0})`
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        ),
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setRosterStatusFilter(tab.key)}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer ${
                        rosterStatusFilter === tab.key
<<<<<<< HEAD
                          ? tab.key === "FLAGGED"
                            ? "bg-[#F59E0B] text-[#07090D] shadow-sm font-bold"
                            : "bg-[#3B82F6] text-white shadow-sm font-bold"
                          : tab.key === "FLAGGED" &&
                              (sessionDetail.summary.flagged || 0) > 0
                            ? "text-[#F59E0B] hover:text-[#FDE68A]"
                            : "text-[#94A3B8] hover:text-[#F8FAFC]"
=======
                          ? tab.key === 'FLAGGED'
                            ? 'bg-[#F59E0B] text-[#07090D] shadow-sm font-bold'
                            : 'bg-[#3B82F6] text-white shadow-sm font-bold'
                          : tab.key === 'FLAGGED' && (sessionDetail.summary.flagged || 0) > 0
                          ? 'text-[#F59E0B] hover:text-[#FDE68A]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative max-w-xs w-full">
                  <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-2.5" />
                  <input
                    type="text"
<<<<<<< HEAD
                    placeholder={tr(
                      "Search student or ID...",
                      "ស្វែងរកឈ្មោះ ឬលេខសម្គាល់និស្សិត...",
                    )}
=======
                    placeholder={tr('Search student or ID...', 'ស្វែងរកឈ្មោះ ឬលេខសម្គាល់និស្សិត...')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-1.5 bg-[#1E293B] border border-[#263247] text-[#F8FAFC] placeholder-slate-500 rounded-xl focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#07090D] text-[#94A3B8] font-medium text-[11px] border-b border-[#263247]">
<<<<<<< HEAD
                    <th className="py-2.5 px-4">
                      {tr("Student ID", "លេខសម្គាល់")}
                    </th>
                    <th className="py-2.5 px-4">
                      {tr("Full Name", "ឈ្មោះពេញ")}
                    </th>
                    <th className="py-2.5 px-4 text-center">
                      {tr("Status", "ស្ថានភាព")}
                    </th>
                    <th className="py-2.5 px-4">
                      {tr("Check-in Time", "ម៉ោងចុះវត្តមាន")}
                    </th>
                    <th className="py-2.5 px-4">
                      {tr("Method", "វិធីសាស្ត្រ")}
                    </th>
                    <th className="py-2.5 px-4">
                      {tr("Notes / Reason", "កំណត់ចំណាំ / មូលហេតុ")}
                    </th>
                    <th className="py-2.5 px-4 text-right">
                      {tr("Action", "សកម្មភាព")}
                    </th>
=======
                    <th className="py-2.5 px-4">{tr('Student ID', 'លេខសម្គាល់')}</th>
                    <th className="py-2.5 px-4">{tr('Full Name', 'ឈ្មោះពេញ')}</th>
                    <th className="py-2.5 px-4 text-center">{tr('Status', 'ស្ថានភាព')}</th>
                    <th className="py-2.5 px-4">{tr('Check-in Time', 'ម៉ោងចុះវត្តមាន')}</th>
                    <th className="py-2.5 px-4">{tr('Method', 'វិធីសាស្ត្រ')}</th>
                    <th className="py-2.5 px-4">{tr('Notes / Reason', 'កំណត់ចំណាំ / មូលហេតុ')}</th>
                    <th className="py-2.5 px-4 text-right">{tr('Action', 'សកម្មភាព')}</th>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#263247]/60">
                  {filteredRoster.map((stu, idx) => (
<<<<<<< HEAD
                    <tr
                      key={`${stu.studentId || stu.studentCode || "stu"}-${idx}`}
                      className="hover:bg-[#1E293B]/40 transition-colors"
                    >
=======
                    <tr key={`${stu.studentId || stu.studentCode || 'stu'}-${idx}`} className="hover:bg-[#1E293B]/40 transition-colors">
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#3B82F6]">
                        {stu.studentCode || stu.studentId}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#F8FAFC]">
                        {stu.name}
                      </td>
                      <td className="py-3.5 px-4 text-center">
<<<<<<< HEAD
                        {stu.isBeforeJoinDate && stu.status === "UNMARKED" ? (
                          sessionDetail.session.status !== "CANCELLED" ? (
=======
                        {stu.isBeforeJoinDate && stu.status === 'UNMARKED' ? (
                          sessionDetail.session.status !== 'CANCELLED' ? (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            <button
                              type="button"
                              onClick={() => setCorrectionTarget(stu)}
                              className="inline-flex items-center justify-center gap-1.5 border rounded-md px-2.5 py-1 text-xs font-mono font-semibold bg-[#1E293B] text-[#94A3B8] border-[#263247] hover:brightness-110 cursor-pointer transition-colors"
                              title={tr(
                                `Not joined yet (joined ${stu.joinedDate}) — click to override`,
<<<<<<< HEAD
                                `មិនទាន់ចូលរៀន (ចូលរៀន ${stu.joinedDate}) — ចុចដើម្បីកែប្រែ`,
=======
                                `មិនទាន់ចូលរៀន (ចូលរៀន ${stu.joinedDate}) — ចុចដើម្បីកែប្រែ`
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              )}
                            >
                              <span>-</span>
                              <span className="font-sans font-normal opacity-90 text-[11px]">
<<<<<<< HEAD
                                {tr("Not Joined", "មិនទាន់ចូលរៀន")}
=======
                                {tr('Not Joined', 'មិនទាន់ចូលរៀន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              </span>
                            </button>
                          ) : (
                            <span className="inline-flex items-center justify-center gap-1.5 border rounded-md px-2.5 py-1 text-xs font-mono font-semibold bg-[#1E293B] text-[#94A3B8] border-[#263247]">
                              <span>-</span>
                              <span className="font-sans font-normal opacity-90 text-[11px]">
<<<<<<< HEAD
                                {tr("Not Joined", "មិនទាន់ចូលរៀន")}
=======
                                {tr('Not Joined', 'មិនទាន់ចូលរៀន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              </span>
                            </span>
                          )
                        ) : (
                          <StatusBadge
                            status={stu.status}
                            showLabel
<<<<<<< HEAD
                            interactive={
                              sessionDetail.session.status !== "CANCELLED"
                            }
                            onClick={
                              sessionDetail.session.status !== "CANCELLED"
=======
                            interactive={sessionDetail.session.status !== 'CANCELLED'}
                            onClick={
                              sessionDetail.session.status !== 'CANCELLED'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                ? () => setCorrectionTarget(stu)
                                : undefined
                            }
                          />
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#94A3B8] font-mono">
                        {stu.checkInTime
                          ? new Date(stu.checkInTime).toLocaleTimeString([], {
<<<<<<< HEAD
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })
                          : "-"}
                      </td>
                      <td className="py-3.5 px-4 text-[#94A3B8]">
                        {stu.method === "QR_SCAN" ||
                        stu.method === "DEEP_LINK" ||
                        stu.method === "SECRET_CODE" ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#00C896] font-medium">
                              <QrCode className="w-3 h-3" />{" "}
                              {stu.method === "SECRET_CODE"
                                ? tr("Secret Code", "កូដសម្ងាត់")
                                : tr("QR Scan", "ស្កេន QR")}
                            </span>
                            {(stu.deviceTag ||
                              typeof stu.distanceMeters === "number") && (
                              <div className="text-[10px] font-mono text-[#94A3B8]/80 flex flex-wrap items-center gap-1.5">
                                {stu.deviceTag && <span>{stu.deviceTag}</span>}
                                {typeof stu.distanceMeters === "number" && (
=======
                              hour: '2-digit',
                              minute: '2-digit',
                              second: '2-digit',
                            })
                          : '-'}
                      </td>
                      <td className="py-3.5 px-4 text-[#94A3B8]">
                        {stu.method === 'QR_SCAN' || stu.method === 'DEEP_LINK' || stu.method === 'SECRET_CODE' ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#00C896] font-medium">
                              <QrCode className="w-3 h-3" />{' '}
                              {stu.method === 'SECRET_CODE'
                                ? tr('Secret Code', 'កូដសម្ងាត់')
                                : tr('QR Scan', 'ស្កេន QR')}
                            </span>
                            {(stu.deviceTag || typeof stu.distanceMeters === 'number') && (
                              <div className="text-[10px] font-mono text-[#94A3B8]/80 flex flex-wrap items-center gap-1.5">
                                {stu.deviceTag && <span>{stu.deviceTag}</span>}
                                {typeof stu.distanceMeters === 'number' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                  <span>· {stu.distanceMeters}m</span>
                                )}
                              </div>
                            )}
                          </div>
<<<<<<< HEAD
                        ) : stu.method === "MANUAL_MONITOR" ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#8B5CF6] font-medium">
                            <UserCheck className="w-3 h-3" />{" "}
                            {tr("Manual Override", "កែប្រែដោយដៃ")}
=======
                        ) : stu.method === 'MANUAL_MONITOR' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#8B5CF6] font-medium">
                            <UserCheck className="w-3 h-3" /> {tr('Manual Override', 'កែប្រែដោយដៃ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                          </span>
                        ) : (
                          <span className="text-[#94A3B8]">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#94A3B8] max-w-xs">
<<<<<<< HEAD
                        {stu.reviewStatus === "FLAGGED" ? (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                              <AlertTriangle className="w-3 h-3" />
                              {tr("Review Needed", "ត្រូវការត្រួតពិនិត្យ")}
                            </span>
                            <div className="text-[11px] text-[#FDE68A]/90">
                              {(stu.antiProxyFlags || [])
                                .map((f) => f.label)
                                .join(" · ") ||
                                stu.notes ||
                                "-"}
                            </div>
                          </div>
                        ) : stu.reviewStatus === "VERIFIED" ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                              <ShieldCheck className="w-3 h-3" />
                              {tr("Verified by Monitor", "បានផ្ទៀងផ្ទាត់")}
                            </span>
                            {stu.notes && (
                              <div className="text-[11px] italic truncate">
                                {stu.notes}
                              </div>
                            )}
                          </div>
                        ) : stu.reviewStatus === "REJECTED" ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              <ShieldAlert className="w-3 h-3" />
                              {tr("Rejected by Monitor", "បានបដិសេធ")}
                            </span>
                            {stu.notes && (
                              <div className="text-[11px] italic truncate">
                                {stu.notes}
                              </div>
                            )}
                          </div>
                        ) : stu.isBeforeJoinDate &&
                          stu.status === "UNMARKED" ? (
                          <span className="text-[11px] text-[#94A3B8] italic">
                            {tr(
                              `Not joined yet (joined ${stu.joinedDate})`,
                              `មិនទាន់ចូលរៀន (ចូលរៀន ${stu.joinedDate})`,
                            )}
                          </span>
                        ) : (
                          <span className="italic truncate block">
                            {stu.notes || "-"}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {sessionDetail.session.status !== "CANCELLED" ? (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {stu.reviewStatus === "FLAGGED" && (
=======
                        {stu.reviewStatus === 'FLAGGED' ? (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30">
                              <AlertTriangle className="w-3 h-3" />
                              {tr('Review Needed', 'ត្រូវការត្រួតពិនិត្យ')}
                            </span>
                            <div className="text-[11px] text-[#FDE68A]/90">
                              {(stu.antiProxyFlags || []).map((f) => f.label).join(' · ') || stu.notes || '-'}
                            </div>
                          </div>
                        ) : stu.reviewStatus === 'VERIFIED' ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                              <ShieldCheck className="w-3 h-3" />
                              {tr('Verified by Monitor', 'បានផ្ទៀងផ្ទាត់')}
                            </span>
                            {stu.notes && <div className="text-[11px] italic truncate">{stu.notes}</div>}
                          </div>
                        ) : stu.reviewStatus === 'REJECTED' ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              <ShieldAlert className="w-3 h-3" />
                              {tr('Rejected by Monitor', 'បានបដិសេធ')}
                            </span>
                            {stu.notes && <div className="text-[11px] italic truncate">{stu.notes}</div>}
                          </div>
                        ) : stu.isBeforeJoinDate && stu.status === 'UNMARKED' ? (
                          <span className="text-[11px] text-[#94A3B8] italic">
                            {tr(
                              `Not joined yet (joined ${stu.joinedDate})`,
                              `មិនទាន់ចូលរៀន (ចូលរៀន ${stu.joinedDate})`
                            )}
                          </span>
                        ) : (
                          <span className="italic truncate block">{stu.notes || '-'}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {sessionDetail.session.status !== 'CANCELLED' ? (
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {stu.reviewStatus === 'FLAGGED' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              <>
                                <Button
                                  variant="accent"
                                  size="xs"
<<<<<<< HEAD
                                  isLoading={
                                    reviewingStudentId === stu.studentId
                                  }
                                  onClick={() =>
                                    handleReviewFlagged(
                                      stu.studentId,
                                      "APPROVE",
                                    )
                                  }
                                >
                                  {tr("Verify", "អនុម័ត")}
=======
                                  isLoading={reviewingStudentId === stu.studentId}
                                  onClick={() => handleReviewFlagged(stu.studentId, 'APPROVE')}
                                >
                                  {tr('Verify', 'អនុម័ត')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                </Button>
                                <Button
                                  variant="danger"
                                  size="xs"
<<<<<<< HEAD
                                  isLoading={
                                    reviewingStudentId === stu.studentId
                                  }
                                  onClick={() =>
                                    handleReviewFlagged(
                                      stu.studentId,
                                      "MARK_ABSENT",
                                    )
                                  }
                                >
                                  {tr("Mark A", "កត់ A")}
=======
                                  isLoading={reviewingStudentId === stu.studentId}
                                  onClick={() => handleReviewFlagged(stu.studentId, 'MARK_ABSENT')}
                                >
                                  {tr('Mark A', 'កត់ A')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                </Button>
                              </>
                            )}
                            <Button
                              variant="secondary"
                              size="xs"
                              onClick={() => setCorrectionTarget(stu)}
                            >
<<<<<<< HEAD
                              {tr("Change Status", "ផ្លាស់ប្តូរស្ថានភាព")}
                            </Button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#94A3B8] font-mono">
                            {tr("No Class", "គ្មានម៉ោងរៀន")}
                          </span>
=======
                              {tr('Change Status', 'ផ្លាស់ប្តូរស្ថានភាព')}
                            </Button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#94A3B8] font-mono">{tr('No Class', 'គ្មានម៉ោងរៀន')}</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Sessions List Table View */
        <div className="space-y-6">
          <PageHeader
            title={
              isSubMonitorMode
<<<<<<< HEAD
                ? tr(
                    "Class Duty · Attendance Sessions",
                    "ភារកិច្ចអនុប្រធានថ្នាក់ · វគ្គវត្តមាន",
                  )
                : tr("Attendance Sessions", "វគ្គវត្តមាន")
=======
                ? tr('Class Duty · Attendance Sessions', 'ភារកិច្ចអនុប្រធានថ្នាក់ · វគ្គវត្តមាន')
                : tr('Attendance Sessions', 'វគ្គវត្តមាន')
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
            }
            subtitle={
              isSubMonitorMode
                ? tr(
<<<<<<< HEAD
                    "Sub-Monitor Mode: Start QR, view live roster, override attendance, review GPS flags, and finalize sessions. All changes are logged under your name.",
                    "មុខងារអនុប្រធានថ្នាក់៖ បើក QR មើលបញ្ជីវត្តមានផ្ទាល់ កែប្រែវត្តមាន ពិនិត្យ GPS និងបញ្ចប់វគ្គ។ រាល់ការកែប្រែត្រូវកត់ត្រាឈ្មោះរបស់អ្នក។",
                  )
                : tr(
                    "Scheduled, active, and finalized lecture sessions organized by subject and date",
                    "វគ្គសិក្សាដែលបានកំណត់ សកម្ម និងបានបញ្ចប់ រៀបចំតាមមុខវិជ្ជា និងកាលបរិច្ឆេទ",
=======
                    'Sub-Monitor Mode: Start QR, view live roster, override attendance, review GPS flags, and finalize sessions. All changes are logged under your name.',
                    'មុខងារអនុប្រធានថ្នាក់៖ បើក QR មើលបញ្ជីវត្តមានផ្ទាល់ កែប្រែវត្តមាន ពិនិត្យ GPS និងបញ្ចប់វគ្គ។ រាល់ការកែប្រែត្រូវកត់ត្រាឈ្មោះរបស់អ្នក។'
                  )
                : tr(
                    'Scheduled, active, and finalized lecture sessions organized by subject and date',
                    'វគ្គសិក្សាដែលបានកំណត់ សកម្ម និងបានបញ្ចប់ រៀបចំតាមមុខវិជ្ជា និងកាលបរិច្ឆេទ'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  )
            }
            actions={
              <Button
                variant="primary"
                size="sm"
                onClick={() => setShowCreateModal(true)}
                leftIcon={<PlusCircle className="w-4 h-4" />}
              >
<<<<<<< HEAD
                {tr("Create Session", "បង្កើតវគ្គថ្មី")}
=======
                {tr('Create Session', 'បង្កើតវគ្គថ្មី')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </Button>
            }
          />

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#07090D] border border-[#263247] rounded-lg max-w-md">
            <button
<<<<<<< HEAD
              onClick={() => setFilterStatus("ALL")}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === "ALL"
                  ? "bg-[#1E293B] text-[#F8FAFC] font-semibold border border-[#263247] shadow-xs"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] font-medium"
=======
              onClick={() => setFilterStatus('ALL')}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === 'ALL'
                  ? 'bg-[#1E293B] text-[#F8FAFC] font-semibold border border-[#263247] shadow-xs'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] font-medium'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              }`}
            >
              {tr(`All (${sessions.length})`, `ទាំងអស់ (${sessions.length})`)}
            </button>
            <button
<<<<<<< HEAD
              onClick={() => setFilterStatus("ACTIVE")}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === "ACTIVE"
                  ? "bg-[#1E293B] text-[#00C896] font-semibold border border-[#00C896]/30 shadow-xs"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] font-medium"
              }`}
            >
              {tr("Active", "សកម្ម")}
            </button>
            <button
              onClick={() => setFilterStatus("CLOSED")}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === "CLOSED"
                  ? "bg-[#1E293B] text-[#94A3B8] font-semibold border border-[#263247] shadow-xs"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] font-medium"
              }`}
            >
              {tr("Closed", "បានបិទ")}
            </button>
            <button
              onClick={() => setFilterStatus("CANCELLED")}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === "CANCELLED"
                  ? "bg-[#1E293B] text-[#F59E0B] font-semibold border border-[#F59E0B]/30 shadow-xs"
                  : "text-[#94A3B8] hover:text-[#F8FAFC] font-medium"
              }`}
            >
              {tr("Cancelled", "ផ្អាករៀន")}
=======
              onClick={() => setFilterStatus('ACTIVE')}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === 'ACTIVE'
                  ? 'bg-[#1E293B] text-[#00C896] font-semibold border border-[#00C896]/30 shadow-xs'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] font-medium'
              }`}
            >
              {tr('Active', 'សកម្ម')}
            </button>
            <button
              onClick={() => setFilterStatus('CLOSED')}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === 'CLOSED'
                  ? 'bg-[#1E293B] text-[#94A3B8] font-semibold border border-[#263247] shadow-xs'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] font-medium'
              }`}
            >
              {tr('Closed', 'បានបិទ')}
            </button>
            <button
              onClick={() => setFilterStatus('CANCELLED')}
              className={`flex-1 py-1.5 px-3 text-xs rounded-md transition-colors cursor-pointer ${
                filterStatus === 'CANCELLED'
                  ? 'bg-[#1E293B] text-[#F59E0B] font-semibold border border-[#F59E0B]/30 shadow-xs'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC] font-medium'
              }`}
            >
              {tr('Cancelled', 'ផ្អាករៀន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
            </button>
          </div>

          {/* Sessions List */}
          <div className="bg-[#0D1424] rounded-xl border border-[#263247] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#07090D] text-[#94A3B8] font-medium text-[11px] border-b border-[#263247]">
<<<<<<< HEAD
                    <th className="py-2.5 px-4">
                      {tr("Subject", "មុខវិជ្ជា")}
                    </th>
                    <th className="py-3 px-4">{tr("Topic", "ប្រធានបទ")}</th>
                    <th className="py-3 px-4">
                      {tr("Date & Time", "កាលបរិច្ឆេទ និងម៉ោង")}
                    </th>
                    <th className="py-3 px-4">{tr("Status", "ស្ថានភាព")}</th>
                    <th className="py-3 px-4 text-center">
                      {tr(
                        "Attendance Breakdown (Pr / P / E / A)",
                        "ការបែងចែកវត្តមាន (Pr / P / E / A)",
                      )}
                    </th>
                    <th className="py-3 px-4 text-right">
                      {tr("Actions", "សកម្មភាព")}
                    </th>
=======
                    <th className="py-2.5 px-4">{tr('Subject', 'មុខវិជ្ជា')}</th>
                    <th className="py-3 px-4">{tr('Topic', 'ប្រធានបទ')}</th>
                    <th className="py-3 px-4">{tr('Date & Time', 'កាលបរិច្ឆេទ និងម៉ោង')}</th>
                    <th className="py-3 px-4">{tr('Status', 'ស្ថានភាព')}</th>
                    <th className="py-3 px-4 text-center">{tr('Attendance Breakdown (Pr / P / E / A)', 'ការបែងចែកវត្តមាន (Pr / P / E / A)')}</th>
                    <th className="py-3 px-4 text-right">{tr('Actions', 'សកម្មភាព')}</th>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#263247]">
                  {filteredSessions.length === 0 ? (
                    <tr>
<<<<<<< HEAD
                      <td
                        colSpan={6}
                        className="py-8 text-center text-[#94A3B8]"
                      >
                        {tr(
                          "No sessions found for this filter.",
                          "រកមិនឃើញវគ្គសិក្សាសម្រាប់តម្រងនេះទេ។",
                        )}
=======
                      <td colSpan={6} className="py-8 text-center text-[#94A3B8]">
                        {tr('No sessions found for this filter.', 'រកមិនឃើញវគ្គសិក្សាសម្រាប់តម្រងនេះទេ។')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      </td>
                    </tr>
                  ) : (
                    filteredSessions.map((s) => (
<<<<<<< HEAD
                      <tr
                        key={s.id}
                        className="hover:bg-[#1E293B]/50 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#F8FAFC]">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#3B82F6] font-mono">
                              {s.subjectCode}
                            </span>
=======
                      <tr key={s.id} className="hover:bg-[#1E293B]/50 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-[#F8FAFC]">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[#3B82F6] font-mono">{s.subjectCode}</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            {s.lectureNumber && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/30">
                                {s.lectureNumber}
                              </span>
                            )}
<<<<<<< HEAD
                            {s.autoSyncLinkedSessions &&
                              (s.linkedSessionIds?.length || 0) > 0 && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
                                  1-Scan Sync
                                </span>
                              )}
                          </div>
                          <div className="text-[11px] font-normal text-[#94A3B8]">
                            {s.subjectName}
                          </div>
=======
                            {s.autoSyncLinkedSessions && (s.linkedSessionIds?.length || 0) > 0 && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
                                1-Scan Sync
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-normal text-[#94A3B8]">{s.subjectName}</div>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        </td>
                        <td className="py-3.5 px-4 text-[#F8FAFC] max-w-xs">
                          <div className="truncate flex items-center gap-1.5">
                            {s.isMakeUp && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#3B82F6]/15 text-[#93C5FD] border border-[#3B82F6]/30 shrink-0">
<<<<<<< HEAD
                                {tr("MAKE-UP", "បង្រៀនសង")}
=======
                                {tr('MAKE-UP', 'បង្រៀនសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              </span>
                            )}
                            <span className="truncate">{s.topic}</span>
                          </div>
<<<<<<< HEAD
                          {s.status === "CANCELLED" && s.cancellationReason && (
                            <div className="text-[11px] text-[#F59E0B] truncate">
                              {s.cancellationReason}
                            </div>
                          )}
                          {s.status === "CANCELLED" && s.makeUpSession && (
                            <div className="text-[10px] font-mono text-[#93C5FD] truncate flex items-center gap-1 mt-0.5">
                              <Link2 className="w-3 h-3 shrink-0" />
                              <span>
                                {tr("Make-Up:", "ម៉ោងសង៖")}{" "}
                                {s.makeUpSession.sessionDate}
                              </span>
=======
                          {s.status === 'CANCELLED' && s.cancellationReason && (
                            <div className="text-[11px] text-[#F59E0B] truncate">{s.cancellationReason}</div>
                          )}
                          {s.status === 'CANCELLED' && s.makeUpSession && (
                            <div className="text-[10px] font-mono text-[#93C5FD] truncate flex items-center gap-1 mt-0.5">
                              <Link2 className="w-3 h-3 shrink-0" />
                              <span>{tr('Make-Up:', 'ម៉ោងសង៖')} {s.makeUpSession.sessionDate}</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            </div>
                          )}
                          {s.isMakeUp && s.makeUpForDate && (
                            <div className="text-[10px] font-mono text-[#94A3B8] truncate flex items-center gap-1 mt-0.5">
                              <Link2 className="w-3 h-3 shrink-0" />
<<<<<<< HEAD
                              <span>
                                {tr("For missed:", "ជំនួសថ្ងៃទី៖")}{" "}
                                {s.makeUpForDate}
                              </span>
=======
                              <span>{tr('For missed:', 'ជំនួសថ្ងៃទី៖')} {s.makeUpForDate}</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-[#94A3B8] font-mono">
                          <div>{s.sessionDate}</div>
                          <div className="text-[11px] text-[#94A3B8]/70">
                            {s.startTime} - {s.endTime}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
<<<<<<< HEAD
                              s.status === "ACTIVE"
                                ? "bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30"
                                : s.status === "CANCELLED"
                                  ? "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30"
                                  : "bg-[#1E293B] text-[#94A3B8] border border-[#263247]"
                            }`}
                          >
                            {s.status === "ACTIVE"
                              ? tr("ACTIVE", "សកម្ម")
                              : s.status === "CANCELLED"
                                ? tr("NO CLASS", "ផ្អាករៀន")
                                : tr("CLOSED", "បានបិទ")}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {s.status === "CANCELLED" ? (
                            <span className="text-[11px] text-[#94A3B8] font-mono">
                              {tr("Excluded from stats", "មិនរាប់ក្នុងស្ថិតិ")}
                            </span>
                          ) : (
                            <div className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums">
                              <span className="text-[#00C896] font-bold">
                                {s.presentCount} Pr
                              </span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-[#3B82F6]">
                                {s.permissionCount} P
                              </span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-[#F59E0B]">
                                {s.excusedCount} E
                              </span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-rose-400">
                                {s.absentCount} A
                              </span>
=======
                              s.status === 'ACTIVE'
                                ? 'bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30'
                                : s.status === 'CANCELLED'
                                ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30'
                                : 'bg-[#1E293B] text-[#94A3B8] border border-[#263247]'
                            }`}
                          >
                            {s.status === 'ACTIVE'
                              ? tr('ACTIVE', 'សកម្ម')
                              : s.status === 'CANCELLED'
                              ? tr('NO CLASS', 'ផ្អាករៀន')
                              : tr('CLOSED', 'បានបិទ')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {s.status === 'CANCELLED' ? (
                            <span className="text-[11px] text-[#94A3B8] font-mono">
                              {tr('Excluded from stats', 'មិនរាប់ក្នុងស្ថិតិ')}
                            </span>
                          ) : (
                            <div className="inline-flex items-center gap-2 font-mono text-[11px] tabular-nums">
                              <span className="text-[#00C896] font-bold">{s.presentCount} Pr</span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-[#3B82F6]">{s.permissionCount} P</span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-[#F59E0B]">{s.excusedCount} E</span>
                              <span className="text-[#263247]">/</span>
                              <span className="text-rose-400">{s.absentCount} A</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
<<<<<<< HEAD
                            {s.status === "CANCELLED" ? (
=======
                            {s.status === 'CANCELLED' ? (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              s.makeUpSession ? (
                                <Button
                                  variant="secondary"
                                  size="xs"
<<<<<<< HEAD
                                  onClick={() =>
                                    setSelectedSessionId(s.makeUpSession!.id)
                                  }
                                  leftIcon={<Link2 className="w-3 h-3" />}
                                >
                                  {tr("View Make-Up", "មើលម៉ោងសង")}
=======
                                  onClick={() => setSelectedSessionId(s.makeUpSession!.id)}
                                  leftIcon={<Link2 className="w-3 h-3" />}
                                >
                                  {tr('View Make-Up', 'មើលម៉ោងសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                </Button>
                              ) : (
                                !isSubMonitorMode && (
                                  <>
                                    <Button
                                      variant="primary"
                                      size="xs"
                                      onClick={() => setMakeUpTarget(s)}
<<<<<<< HEAD
                                      leftIcon={
                                        <CalendarPlus className="w-3 h-3" />
                                      }
                                    >
                                      {tr("Make-Up", "បង្រៀនសង")}
=======
                                      leftIcon={<CalendarPlus className="w-3 h-3" />}
                                    >
                                      {tr('Make-Up', 'បង្រៀនសង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                    </Button>
                                    <Button
                                      variant="accent"
                                      size="xs"
                                      isLoading={restoringSessionId === s.id}
                                      onClick={() => handleRestoreSession(s)}
<<<<<<< HEAD
                                      leftIcon={
                                        <RotateCcw className="w-3 h-3" />
                                      }
                                    >
                                      {tr(
                                        "Restore & Start QR",
                                        "ស្ដារ និងបើក QR",
                                      )}
=======
                                      leftIcon={<RotateCcw className="w-3 h-3" />}
                                    >
                                      {tr('Restore & Start QR', 'ស្ដារ និងបើក QR')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                    </Button>
                                  </>
                                )
                              )
                            ) : (
                              <button
                                onClick={() => setProjectorSessionId(s.id)}
                                className="p-1.5 text-[#94A3B8] hover:text-[#00C896] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
<<<<<<< HEAD
                                title={tr(
                                  "Projector QR & Secret Code",
                                  "QR អេក្រង់បញ្ចាំង និងលេខកូដសម្ងាត់",
                                )}
=======
                                title={tr('Projector QR & Secret Code', 'QR អេក្រង់បញ្ចាំង និងលេខកូដសម្ងាត់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                              >
                                <QrCode className="w-4 h-4" />
                              </button>
                            )}
                            <Button
                              variant="secondary"
                              size="xs"
                              onClick={() => setSelectedSessionId(s.id)}
                            >
<<<<<<< HEAD
                              {tr("Roster", "បញ្ជីវត្តមាន")}
=======
                              {tr('Roster', 'បញ្ជីវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                            </Button>
                            {!isSubMonitorMode && (
                              <>
                                <button
                                  onClick={() => handleOpenEditSession(s)}
                                  className="p-1.5 text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
<<<<<<< HEAD
                                  title={tr(
                                    "Edit Session Details",
                                    "កែប្រែព័ត៌មានវគ្គ",
                                  )}
=======
                                  title={tr('Edit Session Details', 'កែប្រែព័ត៌មានវគ្គ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setSessionToDelete(s)}
                                  className="p-1.5 text-[#94A3B8] hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
<<<<<<< HEAD
                                  title={tr("Delete Session", "លុបវគ្គសិក្សា")}
=======
                                  title={tr('Delete Session', 'លុបវគ្គសិក្សា')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Create Session Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-[#07090D]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-[#0D1424] rounded-2xl shadow-2xl max-w-md w-full max-h-[92dvh] overflow-y-auto border border-[#263247]">
            <div className="px-5 py-4 bg-[#07090D] text-[#F8FAFC] flex items-center justify-between border-b border-[#263247]">
              <h3 className="text-sm font-bold text-[#F8FAFC]">
<<<<<<< HEAD
                {tr("Create Attendance Session", "បង្កើតវគ្គវត្តមាន")}
=======
                {tr('Create Attendance Session', 'បង្កើតវគ្គវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[#94A3B8] hover:text-[#F8FAFC] p-1 rounded-lg hover:bg-[#1E293B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Subject / Course", "មុខវិជ្ជា / វគ្គសិក្សា")}{" "}
                  <span className="text-rose-400">*</span>
=======
                  {tr('Subject / Course', 'មុខវិជ្ជា / វគ្គសិក្សា')} <span className="text-rose-400">*</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </label>
                <select
                  required
                  value={newSubId}
                  onChange={(e) => {
                    const selectedId = e.target.value;
                    setNewSubId(selectedId);
                    const sub = subjects.find((s) => s.id === selectedId);
                    if (sub) {
<<<<<<< HEAD
                      const slots = parseScheduleSlots(
                        sub.schedule,
                        sub.room,
                        sub.periods,
                      );
                      setCreateBothPeriods(slots.length >= 2);
                      setAutoSyncBothPeriods(slots.length >= 2);
                      setNewRoom(slots[0]?.room || sub.room || "");
                      if (
                        slots.length > 0 &&
                        slots[0].startTime < slots[0].endTime
                      ) {
=======
                      const slots = parseScheduleSlots(sub.schedule, sub.room, sub.periods);
                      setCreateBothPeriods(slots.length >= 2);
                      setAutoSyncBothPeriods(slots.length >= 2);
                      setNewRoom(slots[0]?.room || sub.room || '');
                      if (slots.length > 0 && slots[0].startTime < slots[0].endTime) {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        setNewStartTime(slots[0].startTime);
                        setNewEndTime(slots[0].endTime);
                        setNewCheckinOpen(slots[0].startTime);
                        setNewCheckinClose(slots[0].endTime);
                      }
                    }
                  }}
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                >
                  {subjects
                    .filter((s) => s.isActive !== false)
                    .map((sub) => (
                      <option key={sub.id} value={sub.id}>
<<<<<<< HEAD
                        {sub.code} · {sub.name} ({sub.room || "TBA"})
=======
                        {sub.code} · {sub.name} ({sub.room || 'TBA'})
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Academic Semester", "ឆមាសសិក្សា")}
=======
                  {tr('Academic Semester', 'ឆមាសសិក្សា')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </label>
                <select
                  value={newSemId}
                  onChange={(e) => setNewSemId(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                >
                  {semesters.map((sem) => (
                    <option key={sem.id} value={sem.id}>
<<<<<<< HEAD
                      {sem.name}{" "}
                      {sem.isActive ? tr("(Active Term)", "(ឆមាសសកម្ម)") : ""}
=======
                      {sem.name} {sem.isActive ? tr('(Active Term)', '(ឆមាសសកម្ម)') : ''}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Session Date", "កាលបរិច្ឆេទវគ្គ")}{" "}
                    <span className="text-rose-400">*</span>
=======
                    {tr('Session Date', 'កាលបរិច្ឆេទវគ្គ')} <span className="text-rose-400">*</span>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Room", "បន្ទប់")}
                  </label>
                  <input
                    type="text"
                    placeholder={tr("e.g. G-101", "ឧ. G-101")}
=======
                    {tr('Room', 'បន្ទប់')}
                  </label>
                  <input
                    type="text"
                    placeholder={tr('e.g. G-101', 'ឧ. G-101')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    value={newRoom}
                    onChange={(e) => setNewRoom(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none placeholder-slate-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Start Time", "ម៉ោងចាប់ផ្តើម")}
=======
                    {tr('Start Time', 'ម៉ោងចាប់ផ្តើម')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="time"
                    required
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("End Time", "ម៉ោងបញ្ចប់")}
=======
                    {tr('End Time', 'ម៉ោងបញ្ចប់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="time"
                    required
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Lecture Topic / Title", "ប្រធានបទ / ចំណងជើងមេរៀន")}
                </label>
                <input
                  type="text"
                  placeholder={tr(
                    "e.g. Distributed Database Sharding",
                    "ឧ. ប្រព័ន្ធទិន្នន័យចែកចាយ",
                  )}
=======
                  {tr('Lecture Topic / Title', 'ប្រធានបទ / ចំណងជើងមេរៀន')}
                </label>
                <input
                  type="text"
                  placeholder={tr('e.g. Distributed Database Sharding', 'ឧ. ប្រព័ន្ធទិន្នន័យចែកចាយ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none placeholder-slate-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Token Rotation Interval", "រយៈពេលបង្វិលកូដ QR")}
                </label>
                <select
                  value={newRotationInterval}
                  onChange={(e) =>
                    setNewRotationInterval(Number(e.target.value))
                  }
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value={30}>
                    {tr(
                      "30 Seconds (Strict Security)",
                      "៣០ វិនាទី (សុវត្ថិភាពតឹងរ៉ឹង)",
                    )}
                  </option>
                  <option value={45}>
                    {tr(
                      "45 Seconds (Standard Recommended)",
                      "៤៥ វិនាទី (ស្តង់ដារណែនាំ)",
                    )}
                  </option>
                  <option value={60}>
                    {tr("60 Seconds (Large Auditoriums)", "៦០ វិនាទី (សាលធំ)")}
                  </option>
                  <option value={300}>
                    {tr(
                      "5 Minutes (Telegram QR Friendly)",
                      "៥ នាទី (ងាយស្រួលផ្ញើ Telegram)",
                    )}
                  </option>
                  <option value={600}>
                    {tr(
                      "10 Minutes (Telegram QR Friendly)",
                      "១០ នាទី (ងាយស្រួលផ្ញើ Telegram)",
                    )}
                  </option>
                  <option value={0}>
                    {tr(
                      "No Auto-Rotate (Valid until Closed · Telegram)",
                      "មិនប្តូរស្វ័យប្រវត្តិ (ប្រើរហូតបិទវគ្គ · Telegram)",
                    )}
                  </option>
=======
                  {tr('Token Rotation Interval', 'រយៈពេលបង្វិលកូដ QR')}
                </label>
                <select
                  value={newRotationInterval}
                  onChange={(e) => setNewRotationInterval(Number(e.target.value))}
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value={30}>{tr('30 Seconds (Strict Security)', '៣០ វិនាទី (សុវត្ថិភាពតឹងរ៉ឹង)')}</option>
                  <option value={45}>{tr('45 Seconds (Standard Recommended)', '៤៥ វិនាទី (ស្តង់ដារណែនាំ)')}</option>
                  <option value={60}>{tr('60 Seconds (Large Auditoriums)', '៦០ វិនាទី (សាលធំ)')}</option>
                  <option value={300}>{tr('5 Minutes (Telegram QR Friendly)', '៥ នាទី (ងាយស្រួលផ្ញើ Telegram)')}</option>
                  <option value={600}>{tr('10 Minutes (Telegram QR Friendly)', '១០ នាទី (ងាយស្រួលផ្ញើ Telegram)')}</option>
                  <option value={0}>{tr('No Auto-Rotate (Valid until Closed · Telegram)', 'មិនប្តូរស្វ័យប្រវត្តិ (ប្រើរហូតបិទវគ្គ · Telegram)')}</option>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </select>
                {(newRotationInterval === 0 || newRotationInterval >= 300) && (
                  <p className="text-[11px] text-[#00C896] mt-1">
                    {tr(
                      'Best for sharing QR in Telegram. Pair with GPS "Flag for Review" and 1-Device Lock (always on).',
<<<<<<< HEAD
                      'ល្អសម្រាប់ផ្ញើ QR ក្នុង Telegram។ សូមប្រើរួមជាមួយ GPS "ដាក់សញ្ញាត្រួតពិនិត្យ" និងការចាក់សោ ១ ឧបករណ៍។',
=======
                      'ល្អសម្រាប់ផ្ញើ QR ក្នុង Telegram។ សូមប្រើរួមជាមួយ GPS "ដាក់សញ្ញាត្រួតពិនិត្យ" និងការចាក់សោ ១ ឧបករណ៍។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    )}
                  </p>
                )}
              </div>

              {/* Dual-Period P1 & P2 Setup */}
              <div className="p-3 bg-[#07090D] border border-[#263247] rounded-xl space-y-2.5">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={createBothPeriods}
                    onChange={(e) => setCreateBothPeriods(e.target.checked)}
                    className="mt-0.5 rounded border-[#263247] bg-[#1E293B] text-[#3B82F6]"
                  />
                  <div className="text-xs">
                    <div className="font-semibold text-[#F8FAFC]">
<<<<<<< HEAD
                      {tr(
                        "Create both P1 & P2 sessions today",
                        "បង្កើតទាំងវគ្គ P1 និង P2 ថ្ងៃនេះ",
                      )}
                    </div>
                    <div className="text-[11px] text-[#94A3B8]">
                      {tr(
                        "Automatically opens Period 1 & Period 2 (e.g. 17:30–19:00 & 19:00–20:30) as separate records.",
                        "បើកវគ្គ P1 និង P2 ដោយស្វ័យប្រវត្តិ ដើម្បីរក្សាភាពត្រឹមត្រូវនៃរបាយការណ៍ ២ វគ្គ/ថ្ងៃ។",
=======
                      {tr('Create both P1 & P2 sessions today', 'បង្កើតទាំងវគ្គ P1 និង P2 ថ្ងៃនេះ')}
                    </div>
                    <div className="text-[11px] text-[#94A3B8]">
                      {tr(
                        'Automatically opens Period 1 & Period 2 (e.g. 17:30–19:00 & 19:00–20:30) as separate records.',
                        'បើកវគ្គ P1 និង P2 ដោយស្វ័យប្រវត្តិ ដើម្បីរក្សាភាពត្រឹមត្រូវនៃរបាយការណ៍ ២ វគ្គ/ថ្ងៃ។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      )}
                    </div>
                  </div>
                </label>

                {createBothPeriods && !createAsCancelled && (
                  <label className="flex items-start gap-2.5 pl-5 pt-2 border-t border-[#263247]/60 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoSyncBothPeriods}
                      onChange={(e) => setAutoSyncBothPeriods(e.target.checked)}
                      className="mt-0.5 rounded border-[#263247] bg-[#1E293B] text-[#00C896]"
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-[#00C896]">
<<<<<<< HEAD
                        {tr(
                          "1 Scan marks both P1 & P2 Present (Pr)",
                          "ស្កេន QR ១ ដងកត់ទាំង P1 & P2 ជាវត្តមាន (Pr)",
                        )}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">
                        {tr(
                          "You can still manually mark anyone Absent (A) or Permission (P) in P2 if they leave at break.",
                          "អ្នកនៅតែអាចកែប្រែ P2 ជា A ឬ P បានប្រសិនបើមាននិស្សិតចេញមុនពេលសម្រាក។",
=======
                        {tr('1 Scan marks both P1 & P2 Present (Pr)', 'ស្កេន QR ១ ដងកត់ទាំង P1 & P2 ជាវត្តមាន (Pr)')}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">
                        {tr(
                          'You can still manually mark anyone Absent (A) or Permission (P) in P2 if they leave at break.',
                          'អ្នកនៅតែអាចកែប្រែ P2 ជា A ឬ P បានប្រសិនបើមាននិស្សិតចេញមុនពេលសម្រាក។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        )}
                      </div>
                    </div>
                  </label>
                )}

                {!isSubMonitorMode && (
                  <>
                    <label className="flex items-start gap-2.5 pt-2 border-t border-[#263247]/60 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={createAsCancelled}
                        onChange={(e) => setCreateAsCancelled(e.target.checked)}
                        className="mt-0.5 rounded border-[#263247] bg-[#1E293B] text-[#F59E0B]"
                      />
                      <div className="text-xs">
                        <div className="font-semibold text-[#F59E0B]">
<<<<<<< HEAD
                          {tr(
                            "Mark as Cancelled / Lecturer Leave (No Class)",
                            "កត់ត្រាថាផ្អាកការបង្រៀន (សាស្ត្រាចារ្យសុំច្បាប់)",
                          )}
                        </div>
                        <div className="text-[11px] text-[#94A3B8]">
                          {tr(
                            "Skips QR code generation and excludes this session from attendance percentages.",
                            "មិនបង្កើតកូដ QR និងមិនរាប់បញ្ចូលក្នុងអត្រាវត្តមាននិស្សិតទេ។",
=======
                          {tr('Mark as Cancelled / Lecturer Leave (No Class)', 'កត់ត្រាថាផ្អាកការបង្រៀន (សាស្ត្រាចារ្យសុំច្បាប់)')}
                        </div>
                        <div className="text-[11px] text-[#94A3B8]">
                          {tr(
                            'Skips QR code generation and excludes this session from attendance percentages.',
                            'មិនបង្កើតកូដ QR និងមិនរាប់បញ្ចូលក្នុងអត្រាវត្តមាននិស្សិតទេ។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                          )}
                        </div>
                      </div>
                    </label>

                    {createAsCancelled && (
                      <div className="pl-5 pt-1">
                        <input
                          type="text"
                          value={createCancelReason}
<<<<<<< HEAD
                          onChange={(e) =>
                            setCreateCancelReason(e.target.value)
                          }
                          placeholder={tr(
                            "Reason (e.g. Lecturer on leave)",
                            "មូលហេតុ (ឧ. សាស្ត្រាចារ្យសុំច្បាប់)",
                          )}
=======
                          onChange={(e) => setCreateCancelReason(e.target.value)}
                          placeholder={tr('Reason (e.g. Lecturer on leave)', 'មូលហេតុ (ឧ. សាស្ត្រាចារ្យសុំច្បាប់)')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                          className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#F59E0B] focus:outline-none"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Anti-Proxy Protection Settings */}
              {!createAsCancelled && (
                <div className="p-3 bg-[#07090D] border border-[#263247] rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8FAFC]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" />
<<<<<<< HEAD
                      {tr("Anti-Proxy Protection", "ការការពារការស្កេនជំនួស")}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                      {tr("1 Device: Always ON", "១ ឧបករណ៍៖ បើកជានិច្ច")}
=======
                      {tr('Anti-Proxy Protection', 'ការការពារការស្កេនជំនួស')}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                      {tr('1 Device: Always ON', '១ ឧបករណ៍៖ បើកជានិច្ច')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#94A3B8] mb-1">
<<<<<<< HEAD
                        {tr("GPS Classroom Check", "ផ្ទៀងផ្ទាត់ទីតាំង GPS")}
                      </label>
                      <select
                        value={newGpsMode}
                        onChange={(e) =>
                          setNewGpsMode(
                            e.target.value as "OFF" | "FLAG" | "STRICT",
                          )
                        }
                        className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                      >
                        <option value="OFF">{tr("Off", "បិទ")}</option>
                        <option value="FLAG">
                          {tr(
                            "Flag for Review (Recommended)",
                            "ដាក់សញ្ញាត្រួតពិនិត្យ",
                          )}
                        </option>
                        <option value="STRICT">
                          {tr("Strict Block Outside Range", "ទប់ស្កាត់តឹងរ៉ឹង")}
                        </option>
=======
                        {tr('GPS Classroom Check', 'ផ្ទៀងផ្ទាត់ទីតាំង GPS')}
                      </label>
                      <select
                        value={newGpsMode}
                        onChange={(e) => setNewGpsMode(e.target.value as 'OFF' | 'FLAG' | 'STRICT')}
                        className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                      >
                        <option value="OFF">{tr('Off', 'បិទ')}</option>
                        <option value="FLAG">{tr('Flag for Review (Recommended)', 'ដាក់សញ្ញាត្រួតពិនិត្យ')}</option>
                        <option value="STRICT">{tr('Strict Block Outside Range', 'ទប់ស្កាត់តឹងរ៉ឹង')}</option>
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#94A3B8] mb-1">
<<<<<<< HEAD
                        {tr("Allowed Radius", "កាំអនុញ្ញាត")}
                      </label>
                      <select
                        value={newGpsRadius}
                        disabled={newGpsMode === "OFF"}
                        onChange={(e) =>
                          setNewGpsRadius(Number(e.target.value))
                        }
=======
                        {tr('Allowed Radius', 'កាំអនុញ្ញាត')}
                      </label>
                      <select
                        value={newGpsRadius}
                        disabled={newGpsMode === 'OFF'}
                        onChange={(e) => setNewGpsRadius(Number(e.target.value))}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none disabled:opacity-50"
                      >
                        <option value={100}>100m</option>
                        <option value={150}>150m</option>
                        <option value={200}>200m</option>
                        <option value={300}>300m</option>
                        <option value={500}>500m</option>
                      </select>
                    </div>
                  </div>

<<<<<<< HEAD
                  {newGpsMode !== "OFF" && (
=======
                  {newGpsMode !== 'OFF' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    <div className="space-y-2 pt-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        isLoading={isCapturingNewGps}
<<<<<<< HEAD
                        onClick={() => handleCaptureClassroomGps("create")}
                        leftIcon={
                          <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                        }
                      >
                        {tr(
                          "Use My Current Classroom Location",
                          "ចាប់យកទីតាំងថ្នាក់រៀនបច្ចុប្បន្ន",
                        )}
=======
                        onClick={() => handleCaptureClassroomGps('create')}
                        leftIcon={<MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />}
                      >
                        {tr('Use My Current Classroom Location', 'ចាប់យកទីតាំងថ្នាក់រៀនបច្ចុប្បន្ន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                      </Button>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          step="any"
                          required
<<<<<<< HEAD
                          placeholder={tr("Latitude", "រយៈទទឹង (Lat)")}
=======
                          placeholder={tr('Latitude', 'រយៈទទឹង (Lat)')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                          value={newGpsLat}
                          onChange={(e) => setNewGpsLat(e.target.value)}
                          className="w-full text-[11px] font-mono p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                        />
                        <input
                          type="number"
                          step="any"
                          required
<<<<<<< HEAD
                          placeholder={tr("Longitude", "រយៈបណ្តោយ (Lng)")}
=======
                          placeholder={tr('Longitude', 'រយៈបណ្តោយ (Lng)')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                          value={newGpsLng}
                          onChange={(e) => setNewGpsLng(e.target.value)}
                          className="w-full text-[11px] font-mono p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-[#263247]">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowCreateModal(false)}
                >
<<<<<<< HEAD
                  {tr("Cancel", "បោះបង់")}
=======
                  {tr('Cancel', 'បោះបង់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isCreating}
<<<<<<< HEAD
                  leftIcon={
                    createAsCancelled ? (
                      <CalendarOff className="w-4 h-4" />
                    ) : (
                      <PlusCircle className="w-4 h-4" />
                    )
                  }
                >
                  {createAsCancelled
                    ? tr("Save Cancelled Class", "រក្សាទុកការផ្អាកការបង្រៀន")
                    : tr(
                        "Create & Launch Projector",
                        "បង្កើត និងបើកអេក្រង់បញ្ចាំង",
                      )}
=======
                  leftIcon={createAsCancelled ? <CalendarOff className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
                >
                  {createAsCancelled
                    ? tr('Save Cancelled Class', 'រក្សាទុកការផ្អាកការបង្រៀន')
                    : tr('Create & Launch Projector', 'បង្កើត និងបើកអេក្រង់បញ្ចាំង')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Projector View Modal */}
      {projectorSessionId && (
        <ProjectorQrModal
          sessionId={projectorSessionId}
          onClose={() => setProjectorSessionId(null)}
          onSessionUpdated={fetchSessions}
        />
      )}

      {/* Manual Status Override Modal */}
      {correctionTarget && selectedSessionId && (
        <ManualCorrectionModal
          sessionId={selectedSessionId}
          studentId={correctionTarget.studentId}
          studentName={correctionTarget.name}
          studentCode={correctionTarget.studentCode}
          currentStatus={correctionTarget.status}
<<<<<<< HEAD
          linkedSessionLabel={
            sessionDetail?.linkedSessions &&
            sessionDetail.linkedSessions.some((ls) => ls.status !== "CANCELLED")
              ? sessionDetail.linkedSessions
                  .filter((ls) => ls.status !== "CANCELLED")
                  .map(
                    (ls) => ls.lectureNumber || tr("Partner Session", "វគ្គគូ"),
                  )
                  .join(", ")
              : undefined
          }
=======
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
          onClose={() => setCorrectionTarget(null)}
          onSuccess={() => {
            fetchSessionDetail(selectedSessionId);
            fetchSessions();
          }}
        />
      )}

      {/* Edit Session Modal */}
      {editingSession && (
        <div className="fixed inset-0 z-50 bg-[#07090D]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-[#0D1424] rounded-2xl shadow-2xl max-w-md w-full max-h-[92dvh] overflow-y-auto border border-[#263247]">
            <div className="px-5 py-4 bg-[#07090D] text-[#F8FAFC] flex items-center justify-between border-b border-[#263247]">
              <div>
                <h3 className="text-sm font-bold text-[#F8FAFC]">
<<<<<<< HEAD
                  {tr("Edit Attendance Session", "កែប្រែវគ្គវត្តមាន")}
=======
                  {tr('Edit Attendance Session', 'កែប្រែវគ្គវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  {editingSession.subjectCode} · {editingSession.sessionDate}
                </p>
              </div>
              <button
                onClick={() => setEditingSession(null)}
                className="text-[#94A3B8] hover:text-[#F8FAFC] p-1 rounded-lg hover:bg-[#1E293B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditSession} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Topic / Title *", "ប្រធានបទ / ចំណងជើង *")}
=======
                  {tr('Topic / Title *', 'ប្រធានបទ / ចំណងជើង *')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </label>
                <input
                  type="text"
                  required
                  value={editTopic}
                  onChange={(e) => setEditTopic(e.target.value)}
<<<<<<< HEAD
                  placeholder={tr(
                    "e.g. Distributed Database Systems",
                    "ឧ. ប្រព័ន្ធទិន្នន័យចែកចាយ",
                  )}
=======
                  placeholder={tr('e.g. Distributed Database Systems', 'ឧ. ប្រព័ន្ធទិន្នន័យចែកចាយ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Lecture Number", "លេខមេរៀន")}
=======
                    {tr('Lecture Number', 'លេខមេរៀន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="text"
                    value={editLectureNumber}
                    onChange={(e) => setEditLectureNumber(e.target.value)}
<<<<<<< HEAD
                    placeholder={tr("e.g. 5", "ឧ. ៥")}
=======
                    placeholder={tr('e.g. 5', 'ឧ. ៥')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Room / Lab", "បន្ទប់ / មន្ទីរពិសោធន៍")}
=======
                    {tr('Room / Lab', 'បន្ទប់ / មន្ទីរពិសោធន៍')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="text"
                    value={editRoom}
                    onChange={(e) => setEditRoom(e.target.value)}
<<<<<<< HEAD
                    placeholder={tr("e.g. Lab 402", "ឧ. Lab 402")}
=======
                    placeholder={tr('e.g. Lab 402', 'ឧ. Lab 402')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Check-in Open Time", "ម៉ោងបើកចុះវត្តមាន")}
=======
                    {tr('Check-in Open Time', 'ម៉ោងបើកចុះវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="time"
                    value={editCheckinOpen}
                    onChange={(e) => setEditCheckinOpen(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                    {tr("Check-in Close Time", "ម៉ោងបិទចុះវត្តមាន")}
=======
                    {tr('Check-in Close Time', 'ម៉ោងបិទចុះវត្តមាន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </label>
                  <input
                    type="time"
                    value={editCheckinClose}
                    onChange={(e) => setEditCheckinClose(e.target.value)}
                    className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              {/* Edit GPS Classroom Verification */}
              <div className="p-3 bg-[#07090D] border border-[#263247] rounded-xl space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8FAFC]">
                    <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
<<<<<<< HEAD
                    {tr("GPS Classroom Check", "ផ្ទៀងផ្ទាត់ទីតាំង GPS")}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                    {tr("1 Device: ON", "១ ឧបករណ៍៖ បើក")}
=======
                    {tr('GPS Classroom Check', 'ផ្ទៀងផ្ទាត់ទីតាំង GPS')}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
                    {tr('1 Device: ON', '១ ឧបករណ៍៖ បើក')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editGpsMode}
<<<<<<< HEAD
                    onChange={(e) =>
                      setEditGpsMode(
                        e.target.value as "OFF" | "FLAG" | "STRICT",
                      )
                    }
                    className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  >
                    <option value="OFF">{tr("Off", "បិទ")}</option>
                    <option value="FLAG">
                      {tr("Flag for Review", "ដាក់សញ្ញាត្រួតពិនិត្យ")}
                    </option>
                    <option value="STRICT">
                      {tr("Strict Block", "ទប់ស្កាត់តឹងរ៉ឹង")}
                    </option>
                  </select>
                  <select
                    value={editGpsRadius}
                    disabled={editGpsMode === "OFF"}
=======
                    onChange={(e) => setEditGpsMode(e.target.value as 'OFF' | 'FLAG' | 'STRICT')}
                    className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                  >
                    <option value="OFF">{tr('Off', 'បិទ')}</option>
                    <option value="FLAG">{tr('Flag for Review', 'ដាក់សញ្ញាត្រួតពិនិត្យ')}</option>
                    <option value="STRICT">{tr('Strict Block', 'ទប់ស្កាត់តឹងរ៉ឹង')}</option>
                  </select>
                  <select
                    value={editGpsRadius}
                    disabled={editGpsMode === 'OFF'}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    onChange={(e) => setEditGpsRadius(Number(e.target.value))}
                    className="w-full text-xs p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none disabled:opacity-50"
                  >
                    <option value={100}>100m</option>
                    <option value={150}>150m</option>
                    <option value={200}>200m</option>
                    <option value={300}>300m</option>
                    <option value={500}>500m</option>
                  </select>
                </div>

<<<<<<< HEAD
                {editGpsMode !== "OFF" && (
=======
                {editGpsMode !== 'OFF' && (
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                  <div className="space-y-2 pt-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      isLoading={isCapturingEditGps}
<<<<<<< HEAD
                      onClick={() => handleCaptureClassroomGps("edit")}
                      leftIcon={
                        <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                      }
                    >
                      {tr(
                        "Use My Current Classroom Location",
                        "ចាប់យកទីតាំងថ្នាក់រៀនបច្ចុប្បន្ន",
                      )}
=======
                      onClick={() => handleCaptureClassroomGps('edit')}
                      leftIcon={<MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />}
                    >
                      {tr('Use My Current Classroom Location', 'ចាប់យកទីតាំងថ្នាក់រៀនបច្ចុប្បន្ន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                    </Button>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        step="any"
                        required
<<<<<<< HEAD
                        placeholder={tr("Latitude", "រយៈទទឹង (Lat)")}
=======
                        placeholder={tr('Latitude', 'រយៈទទឹង (Lat)')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        value={editGpsLat}
                        onChange={(e) => setEditGpsLat(e.target.value)}
                        className="w-full text-[11px] font-mono p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                      />
                      <input
                        type="number"
                        step="any"
                        required
<<<<<<< HEAD
                        placeholder={tr("Longitude", "រយៈបណ្តោយ (Lng)")}
=======
                        placeholder={tr('Longitude', 'រយៈបណ្តោយ (Lng)')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                        value={editGpsLng}
                        onChange={(e) => setEditGpsLng(e.target.value)}
                        className="w-full text-[11px] font-mono p-2 bg-[#1E293B] border border-[#263247] rounded-lg text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-[#263247]">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditingSession(null)}
                >
<<<<<<< HEAD
                  {tr("Cancel", "បោះបង់")}
=======
                  {tr('Cancel', 'បោះបង់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isUpdatingSession}
                  leftIcon={<Check className="w-4 h-4" />}
                >
<<<<<<< HEAD
                  {tr("Save Changes", "រក្សាទុកការផ្លាស់ប្តូរ")}
=======
                  {tr('Save Changes', 'រក្សាទុកការផ្លាស់ប្តូរ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Finalize Session Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!sessionIdToFinalize}
<<<<<<< HEAD
        title={tr(
          "Finalize & Close Session?",
          "បញ្ចប់ និងបិទវគ្គវត្តមានមែនទេ?",
        )}
        message={tr(
          "Finalize and close this session? All unmarked enrolled students will be marked Absent (A).",
          "បញ្ចប់ និងបិទវគ្គសិក្សានេះមែនទេ? និស្សិតដែលមិនបានចុះឈ្មោះទាំងអស់នឹងត្រូវកត់ត្រាថា អវត្តមាន (A)។",
        )}
        consequence={tr(
          "Students will no longer be able to scan the QR code or enter the Secret Code for this session once closed.",
          "និស្សិតនឹងមិនអាចស្កេនកូដ QR ឬបញ្ចូលកូដសម្ងាត់សម្រាប់វគ្គនេះទៀតទេបន្ទាប់ពីបិទ។",
        )}
        confirmLabel={tr("Finalize & Close", "បញ្ចប់ និងបិទវគ្គ")}
        cancelLabel={tr("Cancel", "បោះបង់")}
=======
        title={tr('Finalize & Close Session?', 'បញ្ចប់ និងបិទវគ្គវត្តមានមែនទេ?')}
        message={tr(
          'Finalize and close this session? All unmarked enrolled students will be marked Absent (A).',
          'បញ្ចប់ និងបិទវគ្គសិក្សានេះមែនទេ? និស្សិតដែលមិនបានចុះឈ្មោះទាំងអស់នឹងត្រូវកត់ត្រាថា អវត្តមាន (A)។'
        )}
        consequence={tr(
          'Students will no longer be able to scan the QR code or enter the Secret Code for this session once closed.',
          'និស្សិតនឹងមិនអាចស្កេនកូដ QR ឬបញ្ចូលកូដសម្ងាត់សម្រាប់វគ្គនេះទៀតទេបន្ទាប់ពីបិទ។'
        )}
        confirmLabel={tr('Finalize & Close', 'បញ្ចប់ និងបិទវគ្គ')}
        cancelLabel={tr('Cancel', 'បោះបង់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        variant="danger"
        isLoading={isFinalizingSession}
        onConfirm={handleConfirmFinalize}
        onCancel={() => setSessionIdToFinalize(null)}
      />

      {/* Delete Session Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!sessionToDelete}
<<<<<<< HEAD
        title={tr("Delete Attendance Session?", "លុបវគ្គវត្តមានមែនទេ?")}
        message={tr(
          `Are you sure you want to permanently delete the session "${sessionToDelete?.topic || "Class Session"}" scheduled for ${sessionToDelete?.sessionDate || ""}?`,
          `តើអ្នកប្រាកដជាចង់លុបវគ្គសិក្សា "${sessionToDelete?.topic || "វគ្គសិក្សា"}" ដែលបានកំណត់សម្រាប់ថ្ងៃទី ${sessionToDelete?.sessionDate || ""} ជាអចិន្ត្រៃយ៍មែនទេ?`,
        )}
        consequence={tr(
          "All student attendance records, check-in timestamps, and QR codes associated with this session will also be removed.",
          "កំណត់ត្រាវត្តមាននិស្សិតទាំងអស់ ម៉ោងចុះវត្តមាន និងកូដ QR ដែលពាក់ព័ន្ធនឹងវគ្គនេះក៏នឹងត្រូវលុបផងដែរ។",
        )}
        confirmLabel={tr("Delete Session", "លុបវគ្គសិក្សា")}
        cancelLabel={tr("Cancel", "បោះបង់")}
=======
        title={tr('Delete Attendance Session?', 'លុបវគ្គវត្តមានមែនទេ?')}
        message={tr(
          `Are you sure you want to permanently delete the session "${sessionToDelete?.topic || 'Class Session'}" scheduled for ${sessionToDelete?.sessionDate || ''}?`,
          `តើអ្នកប្រាកដជាចង់លុបវគ្គសិក្សា "${sessionToDelete?.topic || 'វគ្គសិក្សា'}" ដែលបានកំណត់សម្រាប់ថ្ងៃទី ${sessionToDelete?.sessionDate || ''} ជាអចិន្ត្រៃយ៍មែនទេ?`
        )}
        consequence={tr(
          'All student attendance records, check-in timestamps, and QR codes associated with this session will also be removed.',
          'កំណត់ត្រាវត្តមាននិស្សិតទាំងអស់ ម៉ោងចុះវត្តមាន និងកូដ QR ដែលពាក់ព័ន្ធនឹងវគ្គនេះក៏នឹងត្រូវលុបផងដែរ។'
        )}
        confirmLabel={tr('Delete Session', 'លុបវគ្គសិក្សា')}
        cancelLabel={tr('Cancel', 'បោះបង់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
        variant="danger"
        isLoading={isDeletingSession}
        onConfirm={handleConfirmDeleteSession}
        onCancel={() => setSessionToDelete(null)}
      />

      {/* Cancel Active Session Modal */}
      {sessionToCancel && (
        <div className="fixed inset-0 z-50 bg-[#07090D]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0D1424] rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-[#263247]">
            <div className="px-5 py-4 bg-[#07090D] text-[#F8FAFC] flex items-center justify-between border-b border-[#263247]">
              <div>
                <h3 className="text-sm font-bold text-[#F8FAFC]">
<<<<<<< HEAD
                  {tr(
                    "Cancel Class (Lecturer Leave)?",
                    "ផ្អាកការបង្រៀន (សាស្ត្រាចារ្យសុំច្បាប់) មែនទេ?",
                  )}
=======
                  {tr('Cancel Class (Lecturer Leave)?', 'ផ្អាកការបង្រៀន (សាស្ត្រាចារ្យសុំច្បាប់) មែនទេ?')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </h3>
                <p className="text-[11px] text-[#94A3B8]">
                  {sessionToCancel.subjectCode} · {sessionToCancel.sessionDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSessionToCancel(null)}
                className="text-[#94A3B8] hover:text-[#F8FAFC] p-1 rounded-lg hover:bg-[#1E293B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
<<<<<<< HEAD
            <form
              onSubmit={handleConfirmCancelSession}
              className="p-5 space-y-4"
            >
              <p className="text-xs text-[#94A3B8]">
                {tr(
                  "Cancelling clears any partial check-ins for this session (and linked P1/P2 partner), stops QR check-in, and excludes it from attendance percentages.",
                  "ការផ្អាកនឹងលុបការស្កេនបណ្តោះអាសន្ន បិទ QR ហើយមិនរាប់វគ្គនេះក្នុងអត្រាវត្តមាននិស្សិតទេ។",
=======
            <form onSubmit={handleConfirmCancelSession} className="p-5 space-y-4">
              <p className="text-xs text-[#94A3B8]">
                {tr(
                  'Cancelling clears any partial check-ins for this session (and linked P1/P2 partner), stops QR check-in, and excludes it from attendance percentages.',
                  'ការផ្អាកនឹងលុបការស្កេនបណ្តោះអាសន្ន បិទ QR ហើយមិនរាប់វគ្គនេះក្នុងអត្រាវត្តមាននិស្សិតទេ។'
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                )}
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#94A3B8] mb-1">
<<<<<<< HEAD
                  {tr("Reason / Leave Note", "មូលហេតុ / កំណត់ចំណាំ")}
=======
                  {tr('Reason / Leave Note', 'មូលហេតុ / កំណត់ចំណាំ')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </label>
                <input
                  type="text"
                  required
                  value={cancelModalReason}
                  onChange={(e) => setCancelModalReason(e.target.value)}
                  className="w-full text-xs p-2.5 bg-[#1E293B] border border-[#263247] rounded-xl text-[#F8FAFC] focus:border-[#F59E0B] focus:outline-none"
                />
              </div>
              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-[#263247]">
<<<<<<< HEAD
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSessionToCancel(null)}
                >
                  {tr("Back", "ត្រឡប់")}
=======
                <Button variant="secondary" size="sm" onClick={() => setSessionToCancel(null)}>
                  {tr('Back', 'ត្រឡប់')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isCancellingSession}
                  leftIcon={<CalendarOff className="w-4 h-4" />}
                >
<<<<<<< HEAD
                  {tr("Confirm No Class", "បញ្ជាក់ផ្អាកការបង្រៀន")}
=======
                  {tr('Confirm No Class', 'បញ្ជាក់ផ្អាកការបង្រៀន')}
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ScheduleMakeUpModal
        session={makeUpTarget}
        allSessions={sessions}
        linkedSessions={
          makeUpTarget && sessionDetail?.session?.id === makeUpTarget.id
            ? sessionDetail.linkedSessions
            : undefined
        }
        onClose={() => setMakeUpTarget(null)}
        onScheduled={async (created) => {
          await fetchSessions();
          if (created?.id) {
            setSelectedSessionId(created.id);
          } else if (selectedSessionId) {
            await fetchSessionDetail(selectedSessionId);
          }
        }}
      />
<<<<<<< HEAD
      <ConfirmDialog
        isOpen={Boolean(copyTargetSession)}
        onCancel={() => setCopyTargetSession(null)}
        onConfirm={() => void handleConfirmCopyToLinked()}
        title={
          copyTargetSession
            ? tr(
                `Copy ${sessionDetail?.session.lectureNumber || "Session"} attendance to ${copyTargetSession.lectureNumber}?`,
                `ចម្លងវត្តមានពី ${sessionDetail?.session.lectureNumber || "វគ្គនេះ"} ទៅ ${copyTargetSession.lectureNumber} មែនទេ?`,
              )
            : ""
        }
        message={
          copyTargetSession
            ? tr(
                `All student statuses (Pr / P / E / A) in ${sessionDetail?.session.lectureNumber || "this session"} will be copied to ${copyTargetSession.lectureNumber} (${copyTargetSession.startTime}-${copyTargetSession.endTime}).`,
                `ស្ថានភាពនិស្សិតទាំងអស់ (Pr / P / E / A) ក្នុង ${sessionDetail?.session.lectureNumber || "វគ្គនេះ"} នឹងត្រូវចម្លងទៅ ${copyTargetSession.lectureNumber} (${copyTargetSession.startTime}-${copyTargetSession.endTime})។`,
              )
            : ""
        }
        consequence={tr(
          "Students whose status already matches will be skipped, and every change will be logged in the Audit Trail.",
          "និស្សិតដែលមានស្ថានភាពដូចគ្នារួចហើយនឹងត្រូវរំលង ហើយរាល់ការផ្លាស់ប្តូរនឹងត្រូវកត់ត្រាក្នុងកំណត់ត្រាសវនកម្ម។",
        )}
        confirmLabel={
          copyTargetSession
            ? tr(
                `Copy to ${copyTargetSession.lectureNumber}`,
                `ចម្លងទៅ ${copyTargetSession.lectureNumber}`,
              )
            : tr("Copy", "ចម្លង")
        }
        cancelLabel={tr("Cancel", "បោះបង់")}
        variant="primary"
        isLoading={isCopyingToLinked}
      />
=======
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    </div>
  );
};
