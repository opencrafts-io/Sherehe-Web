import { createBrowserRouter } from "react-router-dom";
import EventDetails from "../pages/EventDetails/eventDetails";
import AppLayout from "./appLayout";
import EventListing from "../pages/EventListing/eventListing";
import EventBooking from "../pages/EventBooking/eventBooking";
import CreateEvent from "../pages/CreateEvent/createEvent";
import LoginScreen from "../pages/Login/loginScreen";
import AuthCallBack from "../pages/AuthCallBack/authCallBack";
import AuthLoadingScreen from "../pages/AuthLoading/authLoadingScreen";
import Profile from "../pages/Profile/profile";
import MyTickets from "../pages/MyTickets/myTickets";
import MyOrganizedEvents from "../pages/MyOrganizedEvents/myOrganizedEvents";
import TicketPage from "../pages/ticketPage/ticketPage";
import EventAttendedEvents from "../pages/eventAttendedEvents/eventAttendedEvents";
import OrganizerDashboard from "../pages/organizerDashboard/organizerDashboard";
import RequireAuth from "./requireAuth";
import RootLayout from "./routeLayout";
import GlobalErrorBoundary from "../components/errorBoundary/globalErrorBoundary";
import PaymentConfirmation from "../pages/EventBooking/paymentConfirmation";
import FreeTicketBooked from "../pages/EventBooking/freeTicketBooked";

export const router = createBrowserRouter([
    {
        element: <RootLayout />,
        errorElement: <GlobalErrorBoundary />,
        children: [
            {
                element: <AppLayout />,
                children: [
                    {
                        path: "dashboard",
                        element: <EventListing />,
                    },
                    {
                        path: "events/:id",
                        element: <EventDetails />,
                    },
                    {
                        element: <RequireAuth />,
                        children: [
                            {
                                path: "events/:id/booking",
                                element: <EventBooking />,
                            },
                            {
                                path: "event/:id/payment-confirmation",
                                element: <PaymentConfirmation />
                            },
                            {
                                path: "event/:id/free-ticket-booked",
                                element: <FreeTicketBooked />
                            },
                            {
                                path: "create-event",
                                element: <CreateEvent />,
                            },
                            {
                                path: "profile",
                                element: <Profile />,
                            },
                            {
                                path: "my-tickets",
                                element: <MyTickets />,
                            },
                            {
                                path: "my-ticket/:id",
                                element: <TicketPage />,
                            },
                            {
                                path: "my-ticket/event/:id",
                                element: <EventAttendedEvents />,
                            },
                            {
                                path: "my-organized-events",
                                element: <MyOrganizedEvents />,
                            },
                            {
                                path: "events/organized/:id",
                                element: <OrganizerDashboard />,
                            },
                        ],
                    },

                ],
            },
            {
                path: "/",
                element: <AuthLoadingScreen />,
            },
            {
                path: "login",
                element: < LoginScreen />
            },
            {
                path: "auth/callback",
                element: < AuthCallBack />
            },
        ],
    },
]);