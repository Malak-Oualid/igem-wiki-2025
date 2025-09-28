interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  // List of pages that shouldn't show the header
  const noHeaderPages = [
    "Natural Rubber Manufacturing",
<<<<<<< HEAD
    "Colorectal Cancer Therapeutic",
    "Wastewater Treatment",
    "Engineering",
=======
    "Colorectal Cancer Therapeutic", 
    "Wastewater Treatment",
    "Home"

>>>>>>> origin/main
  ];

  // Don't render header for special application pages
  if (noHeaderPages.includes(title)) {
    return null;
  }

  // Map titles to bubble images
  const getBubbleImage = (pageTitle: string): string | null => {
    const bubbleMap: Record<string, string> = {
      "Human Practices": "/mcgill/temp.webp",
    };

    return bubbleMap[pageTitle] || null;
  };

  const bubbleImage = getBubbleImage(title);

  return (
    <header className="py-5 mb-5" style={{ backgroundColor: "#FEFDF5" }}>
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-12">
            <div className="heading-container">
              <h1 className="human-practices-heading mt-5 mb-2">{title}</h1>
              {bubbleImage && (
                <img
                  src={bubbleImage}
                  alt="decorative bubble"
                  className="bubble-decoration-img"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
