import { useEffect } from "react";
import {
    Outlet,
    useLocation,
    useNavigate,
} from "react-router-dom";
import appLocalStorage from "../utils/appLocalStorage";
import { useAuthDialog } from "../pages/AuthDialogContext/context/useAuthDialog";

function RequireAuth() {
    const location = useLocation();
    const navigate = useNavigate();

    const { openLoginDialog } = useAuthDialog();

    const accessToken = appLocalStorage.getAccessToken();

    useEffect(() => {
        if (!accessToken) {
            openLoginDialog(
                `${location.pathname}${location.search}`
            );
        }
    }, [accessToken, location.pathname, location.search, openLoginDialog]);

    if (!accessToken) {
        navigate("/dashboard");
        return;
    }

    return <Outlet />;
}

export default RequireAuth;