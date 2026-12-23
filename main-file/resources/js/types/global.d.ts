import { AxiosInstance } from "axios";
import { route as ziggyRoute } from "ziggy-js";

declare global {
    interface Window {
        axios: AxiosInstance;
    }

    // Ziggy's generated RouteList is not populated in this project, so its
    // strict parameter overloads only produce false positives (e.g. passing a
    // possibly-undefined model id). Keep the Router overload and add a
    // permissive params overload that matches runtime behaviour.
    var route: typeof ziggyRoute & {
        (name: string, params?: unknown, absolute?: boolean): string;
    };
}
