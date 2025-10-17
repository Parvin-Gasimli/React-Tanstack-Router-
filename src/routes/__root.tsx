import * as React from "react";
import {
  Outlet,
  createRootRoute,
  ErrorComponent,
} from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <div>Hello "__root"!</div>
      <Outlet />
      <div>Footer</div>
    </React.Fragment>
  );
}
