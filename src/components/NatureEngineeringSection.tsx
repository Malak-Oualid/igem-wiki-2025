import React from "react";

export const NatureEngineeringSection: React.FC = () => (
  <div
    style={{
      width: "100vw",
      background: "#25457a",
      padding: "4em 0 5em 0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        color: "#fff",
        fontFamily: "Onest, Arial, sans-serif",
        fontWeight: 700,
        fontSize: 28,
        textAlign: "center",
        marginBottom: "2.5em",
        maxWidth: 900,
        lineHeight: 1.25,
      }}
    >
      This enables us to bring nature's engineering powers to diverse<br />fields of synthetic biology.
    </div>
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "5em",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <img src="/mcgill/field1.png" alt="Field 1" style={{ width: 300, height: 300,  objectFit: "cover" }} />
      <img src="/mcgill/field2.png" alt="Field 2" style={{ width: 300, height: 300, objectFit: "cover" }} />
      <img src="/mcgill/field3.png" alt="Field 3" style={{ width: 300, height: 300, objectFit: "cover" }} />
    </div>
  </div>
);
