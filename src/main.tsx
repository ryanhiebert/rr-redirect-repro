import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  useNavigate,
  replace,
  redirect,
  Link,
} from "react-router";

// Minimal reproduction for React Router history bug
function Index() {
  useEffect(() => {
    document.title = "/";
  }, []);

  return (
    <div style={{ maxWidth: "600px" }}>
      <h1>Index Page</h1>
      <h2>React Router History Bug - Minimal Reproduction</h2>
      <p>
        <strong>Testing with React Router v7.9.4</strong>
      </p>
      <p>
        This demonstrates navigation behavior when using loaders that return{" "}
        <code>replace()</code> or <code>redirect()</code>, comparing{" "}
        <code>&lt;Link&gt;</code> navigation to <code>&lt;a&gt;</code>{" "}
        navigation.
      </p>
      <h3>The setup:</h3>
      <ol>
        <li>
          <code>/linklist</code> is a page with links that navigate to either{" "}
          <code>/redirect</code> or <code>/replace</code>
        </li>
        <li>
          <code>/redirect</code> is a route with a loader that returns{" "}
          <code>redirect("../destination")</code>
        </li>
        <li>
          <code>/replace</code> is a route with a loader that returns{" "}
          <code>replace("../destination")</code>
        </li>
        <li>
          <code>/destination</code> is the final page
        </li>
      </ol>
      <h3>How to test:</h3>
      <ol>
        <li>Click the link below to go to the Link List</li>
        <li>On the Link List, try the different navigation methods</li>
        <li>
          After reaching <code>/destination</code>, try the back button and the{" "}
          <code>navigate(-1)</code> button
        </li>
        <li>
          Compare the behavior between <code>&lt;Link&gt;</code> and{" "}
          <code>&lt;a&gt;</code> navigation
        </li>
      </ol>
      <a href="linklist">Start Test → Go to Link List</a>
    </div>
  );
}

function LinkList() {
  useEffect(() => {
    document.title = "/linklist";
  }, []);

  return (
    <div style={{ maxWidth: "600px" }}>
      <h1>Link List</h1>
      <p>
        <a href="/">← Back to the index page</a>
      </p>

      <div>
        <h3>
          <Link to="../replace">
            <code>&lt;Link to="../replace"&gt;</code>
          </Link>
        </h3>
        <p>
          <strong style={{ color: "orange" }}>
            <code>/linklist</code> is missing
          </strong>
          . History is [<code>/</code>, <code>/destination</code>]
        </p>
      </div>

      <div>
        <h3>
          <a href="replace">
            <code>&lt;a href="replace"&gt;</code>
          </a>
        </h3>
        <p>
          <strong style={{ color: "green" }}>
            <code>/linklist</code> is present
          </strong>
          . History is [<code>/</code>, <code>/linklist</code>,{" "}
          <code>/destination</code>]
        </p>
      </div>

      <div>
        <h3>
          <Link to="../redirect">
            <code>&lt;Link to="../redirect"&gt;</code>
          </Link>
        </h3>
        <p>
          <strong style={{ color: "green" }}>
            <code>/linklist</code> is present
          </strong>
          . History is [<code>/</code>, <code>/linklist</code>,{" "}
          <code>/destination</code>]
        </p>
      </div>

      <div>
        <h3>
          <a href="redirect">
            <code>&lt;a href="redirect"&gt;</code>
          </a>
        </h3>
        <p>
          <strong style={{ color: "green" }}>
            <code>/linklist</code> is present
          </strong>
          . History is [<code>/</code>, <code>/linklist</code>,{" "}
          <code>/destination</code>]
        </p>
        <p>
          <strong style={{ color: "red" }}>
            BUT sometimes there's a redirect loop
          </strong>
          . Using only browser back button navigates back as expected, but using{" "}
          <code>navigate(-1)</code> causes a redirect loop.
        </p>
        <p>
          On <strong>Chromium</strong>-based browsers, you can break out of the
          loop by hitting the browser back button twice in a row. In{" "}
          <strong>Safari</strong>, once you enter the loop you can't break out
          without selecting to go further back than one explicitly (i.e. by long
          pressing the back button). In <strong>Gecko</strong>-based browsers,
          using the browsers back button will immediately break you out of the
          loop and work correctly.
        </p>
      </div>
    </div>
  );
}

function Destination() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "/destination";
  }, []);

  return (
    <div style={{ maxWidth: "600px" }}>
      <h1>Destination</h1>
      <p>
        This is the final destination page. You can use either the browser back
        button or the button below to navigate back.
      </p>
      <button onClick={() => navigate(-1)}>navigate(-1)</button>
    </div>
  );
}

const router = createBrowserRouter([
  { index: true, element: <Index /> },
  { path: "linklist", element: <LinkList /> },
  { path: "replace", loader: () => replace("../destination") },
  { path: "redirect", loader: () => redirect("../destination") },
  { path: "destination", element: <Destination /> },
]);

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<RouterProvider router={router} />);
}
