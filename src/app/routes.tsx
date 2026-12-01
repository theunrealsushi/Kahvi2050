import { createBrowserRouter } from "react-router";
import LandingPage from "../pages/LandingPage";
import NarrativeHome from "../pages/NarrativeHome";
import CategoryPage from "../pages/CategoryPage";
import OfferingPage from "../pages/OfferingPage";
import AboutPage from "../pages/AboutPage";
import DataRightsPage from "../pages/DataRightsPage";
import AllOfferingsPage from "../pages/AllOfferingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/about",
    Component: AboutPage,
  },
  {
    path: "/data-rights",
    Component: DataRightsPage,
  },
  {
    path: "/:narrativeId",
    Component: NarrativeHome,
  },
  {
    path: "/:narrativeId/all",
    Component: AllOfferingsPage,
  },
  {
    path: "/:narrativeId/:categoryId",
    Component: CategoryPage,
  },
  {
    path: "/:narrativeId/:categoryId/:offeringId",
    Component: OfferingPage,
  },
]);
