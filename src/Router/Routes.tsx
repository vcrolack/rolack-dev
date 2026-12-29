import {
  Routes as ReactRoutes,
  Route,
  BrowserRouter,
  Navigate,
  Outlet,
} from "react-router-dom";

import { Home, Portfolio, Services, Contact } from "@pages/";
import { HeaderNav, Footer } from "@components/";
import {
  DocumentMeta,
  I18nProvider,
  LANGS,
  localizePath,
  type Lang,
} from "@/i18n";
import { Experience } from "../pages/experience/Experience";

const PAGES = [
  { path: "home", element: <Home /> },
  { path: "portfolio", element: <Portfolio /> },
  { path: "experience", element: <Experience /> },
  { path: "services", element: <Services /> },
  { path: "contact", element: <Contact /> },
];

const LangLayout = ({ lang }: { lang: Lang }) => (
  <I18nProvider lang={lang}>
    <DocumentMeta />
    {/* Header and Nav */}
    <HeaderNav />
    {/* Main content */}
    <Outlet />
    {/* Footer */}
    <Footer />
  </I18nProvider>
);

/**
 * The same pages under each language: English at the root ("/experience"),
 * Spanish under its prefix ("/es/experience").
 */
export const Routes = () => {
  return (
    <BrowserRouter>
      <ReactRoutes>
        {LANGS.map((lang) => {
          const root = localizePath("/", lang);
          return (
            <Route key={lang} path={root} element={<LangLayout lang={lang} />}>
              <Route index element={<Home />} />
              {PAGES.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
              <Route path="*" element={<Navigate to={root} replace />} />
            </Route>
          );
        })}
      </ReactRoutes>
    </BrowserRouter>
  );
};
