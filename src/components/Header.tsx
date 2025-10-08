interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  // List of pages that shouldn't show the header
  const noHeaderPages = [
    "Natural Rubber Manufacturing",
    "Gastrointestinal Therapeutic",
    "Wastewater Treatment",
    "Engineering",
    "Human Practices",
    "Home",
  ];

  // Don't render header for special application pages
  if (noHeaderPages.includes(title)) {
    return null;
  }

  return (
    <header className="py-5 mb-5" style={{ backgroundColor: "#FEFDF5" }}>
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-12">
            <div className="heading-container">
              <h1 className="human-practices-heading mt-5 mb-2">{title}</h1>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// New component for Human Practices header with bubble, with extra top margin
export function HumanPracticesHeader() {
  return (
    <header style={{ marginTop: "25rem", marginBottom: "-13rem" }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <h1 className="hp-heading">Human Practices</h1>
              <img
                  src="https://static.igem.wiki/teams/5556/home/human-practices.webp"
                  alt="decorative bubble"
                  className="bubble-decoration-img"
                />
              <div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
