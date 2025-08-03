import React from "react";

const footerColumns = [
  {
    title: "Shop and Learn",
    items: [
      "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods", "TV & Home",
      "AirTag", "Accessories", "Gift Cards",
      { section: "Apple Wallet", items: ["Wallet"] }
    ]
  },
  {
    title: "Account",
    items: [
      "Manage Your Apple Account", "Apple Store Account", "iCloud.com",
      { section: "Entertainment", items: [
        "Apple One", "Apple TV+", "Apple Music", "Apple Arcade",
        "Apple Podcasts", "Apple Books", "App Store"
      ]}
    ]
  },
  {
    title: "Apple Store",
    items: [
      "Find a Store", "Genius Bar", "Today at Apple", "Group Reservations",
      "Apple Camp", "Apple Trade In", "Ways to Buy", "Recycling Programme",
      "Order Status", "Shopping Help"
    ]
  },
  {
    title: "For Business",
    items: [
      "Apple and Business", "Shop for Business",
      { section: "For Education", items: [
        "Apple and Education", "Shop for Education", "Shop for University"
      ]},
      { section: "For Healthcare", items: [
        "Apple in Healthcare", "Mac in Healthcare", "Health on Apple Watch"
      ]}
    ]
  },
  {
    title: "Apple Values",
    items: [
      "Accessibility", "Education", "Environment", "Privacy", "Supply Chain Innovation"
    ]
  },
  {
    title: "About Apple",
    items: [
      "Newsroom", "Apple Leadership", "Career Opportunities", "Investors",
      "Ethics & Compliance", "Events", "Contact Apple"
    ]
  }
];

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 text-sm text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
        {footerColumns.map((col, i) => (
          <div key={i}>
            <h3 className="font-semibold mb-2">{col.title}</h3>
            <ul className="space-y-1">
              {col.items.map((item, j) =>
                typeof item === "string" ? (
                  <li key={j}>{item}</li>
                ) : (
                  <React.Fragment key={j}>
                    <li className="font-semibold mt-2">{item.section}</li>
                    {item.items.map((subItem, k) => (
                      <li key={k}>{subItem}</li>
                    ))}
                  </React.Fragment>
                )
              )}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom section */}
      <div className="max-w-7xl mx-auto px-4 pb-6 text-xs text-gray-600">
        <div className="border-t border-gray-300 pt-4">
          <p className="mb-2">
            More ways to shop:{" "}
            <a href="#" className="text-blue-600">Find an Apple Store</a> or{" "}
            <a href="#" className="text-blue-600">other retailer</a> near you. Or call{" "}
            <a href="#" className="text-blue-600">000800 040 1966</a>.
          </p>
          <div className="flex flex-wrap justify-between items-center">
            <p className="mb-1">© 2025 Apple Inc. All rights reserved.</p>
            <div className="flex flex-wrap gap-2">
              {["Privacy Policy", "Terms of Use", "Sales Policy", "Legal", "Site Map"].map((link, idx) => (
                <React.Fragment key={idx}>
                  <a href="#" className="hover:underline">{link}</a>
                  {idx !== 4 && <span>|</span>}
                </React.Fragment>
              ))}
            </div>
            <p className="mb-1">India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

