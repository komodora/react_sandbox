import { createBrowserRouter } from "react-router";

import { topics } from "../topics";
import { Home } from "./Home";
import { Layout } from "./Layout";
import { TopicPage } from "./TopicPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      ...topics.map((topic) => ({
        path: `topics/${topic.slug}`,
        element: <TopicPage topic={topic} />,
      })),
    ],
  },
]);
