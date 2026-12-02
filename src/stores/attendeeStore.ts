import { create } from "zustand";
import { getErrorMessage } from "../utils/getErrorMessage";
import type { Attendee } from "../models/attendee";
import attendeeService from "../services/attendeeService";
import appLocalStorage from "../utils/appLocalStorage";
import { persist } from "zustand/middleware";

interface EventAttendeeState {
    isLoading: boolean;
    attendees: Attendee[];
    error: string | null;
}

interface AttendeeState {
    attendeesByEventId: Record<string, EventAttendeeState>;

    getAttendeesByEventId: (page: number, eventId: string, limit?: number) => void;
}

const useAttendeesStore = create<AttendeeState>()(
    persist(
        (set) => ({
            attendeesByEventId: {},
            getAttendeesByEventId: async (page, eventId, limit = 8) => {
                set((state) => ({
                    attendeesByEventId: {
                        ...state.attendeesByEventId,
                        [eventId]: {
                            isLoading: true,
                            attendees: state.attendeesByEventId[eventId]?.attendees ?? [],
                            error: null
                        }
                    }
                }));
                try {
                    const accessTokens = appLocalStorage.getAccessToken();
                    const refreshTokens = appLocalStorage.getRefreshToken();

                    /* 
                        This is to facilitate new users to the application
                        who have no access or refresh tokens so it should just return empty attendees
                    */
                    if (!accessTokens || !refreshTokens) {
                        set((state) => ({
                            attendeesByEventId: {
                                ...state.attendeesByEventId,
                                [eventId]: {
                                    isLoading: false,
                                    attendees: [],
                                    error: null,
                                },
                            },
                        }));
                        return;
                    }

                    const paginatedAttendees = await attendeeService.getAttendeesByEventId(page, limit, eventId);

                    set((state) => ({
                        attendeesByEventId: {
                            ...state.attendeesByEventId,
                            [eventId]: {
                                isLoading: false,
                                attendees: paginatedAttendees.data,
                                error: null,
                            },
                        },
                    }));

                } catch (error) {
                    set((state) => ({
                        attendeesByEventId: {
                            ...state.attendeesByEventId,
                            [eventId]: {
                                isLoading: false,
                                attendees: [],
                                error: getErrorMessage(error),
                            },
                        },
                    }));
                }
            },
        }),
        {
            name: "sherehe-attendees-storage",

            partialize: (state) => ({
                attendeesByEventId: state.attendeesByEventId,
            }),
        }
    ));

export default useAttendeesStore;