
import React from "react";
import {
  Search,
  Bell,
  ChevronDown,
  Menu
} from "lucide-react";

const h = React.createElement;

function Navbar() {
  return h(
    "header",
    { className: "top-navbar" },

    h("div", { className: "navbar-left" },
      h("button", {
        className: "mobile-menu-button",
        type: "button",
        "aria-label": "Menu"
      }, h(Menu, { size: 21 })),

      h("div", { className: "navbar-search" },
        h(Search, { size: 18 }),
        h("input", {
          type: "search",
          placeholder: "Search anything..."
        }),
        h("span", { className: "search-shortcut" }, "⌘ K")
      )
    ),

    h("div", { className: "navbar-right" },
      h("button", {
        className: "navbar-icon-button",
        type: "button",
        "aria-label": "Notifications"
      },
        h(Bell, { size: 20 }),
        h("span", { className: "notification-dot" })
      ),

      h("div", { className: "navbar-divider" }),

      h("div", { className: "navbar-profile" },
        h("div", { className: "profile-avatar" }, "AD"),
        h("div", { className: "profile-info" },
          h("strong", null, "Admin User"),
          h("span", null, "Administrator")
        ),
        h(ChevronDown, { size: 17 })
      )
    )
  );
}

export default Navbar;
