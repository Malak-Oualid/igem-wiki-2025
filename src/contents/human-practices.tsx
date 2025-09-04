import { Inspirations, InspirationLink } from "../components/Inspirations";
import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "../../styles/hp.css";

export function HumanPractices() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const links: InspirationLink[] = [
    { year: 2024, teamName: "JU-Krakow", pageName: "human-practices" },
    { year: 2024, teamName: "EPFL", pageName: "human-practices" },
    { year: 2024, teamName: "Freiburg", pageName: "human-practices" },
    { year: 2024, teamName: "Marburg", pageName: "human-practices" },
    { year: 2024, teamName: "CJUH-JLU-China", pageName: "human-practices" },
    { year: 2024, teamName: "Stanford", pageName: "human-practices" },
  ];

  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

    if (!mapboxgl.accessToken) {
      console.error(
        "Mapbox access token is missing! Please add VITE_MAPBOX_ACCESS_TOKEN to your .env file"
      );
      return;
    }

    if (mapContainerRef.current) {
      mapRef.current = new mapboxgl.Map({
        container: mapContainerRef.current,
        center: [-74.5, 40],
        zoom: 9,
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  return (
    <div className="container"> {/* Single container for everything */}
      {/* Description Box */}
      <div className="row">
        <div className="col-12">
          <div className="desc-container mb-5">
            <div className="desc-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tips Section */}
      <div className="row">
        <div className="col-12">
          <div className="navigation-tips mb-5">
            <div className="navigation-header">
              <h3>Navigation Tips</h3>
              <span className="dropdown-arrow">▼</span>
            </div>
          </div>
        </div>
      </div>

      {/* World Map Section */}
      <div className="row">
        <div className="col-12">
          <div
            style={{ height: "400px", width: "100%" }}
            ref={mapContainerRef}
            className="map-container mb-4"
          />
          <div>
            
          </div>
        </div>
      </div>

      {/* Callout Sections */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="bd-callout bd-callout-info">
            <h4>Silver Medal Criterion #2</h4>
            <p>
              Explain how you have determined your work is responsible and good
              for the world.
            </p>
            <hr />
            <p>
              Visit the{" "}
              <a href="https://competition.igem.org/judging/medals">
                Medals page
              </a>{" "}
              for more information.
            </p>
          </div>

          <div className="bd-callout bd-callout-info">
            <h4>Best Integrated Human Practices</h4>
            <p>
              How does your project affect society and how does society
              influence the direction of your project? How might ethical
              considerations and stakeholder input guide your project purpose,
              design and the experiments you conduct in the lab? How did this
              feedback enter into the process of your work throughout the iGEM
              Competition? Document a thoughtful and creative approach to
              exploring these questions and how your project evolved in the
              process, to compete for this award.
            </p>
            <hr />
            <p>
              Visit the{" "}
              <a href="https://competition.igem.org/judging/special-prizes">
                Special Prizes page
              </a>{" "}
              for more information.
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="row mt-4">
        <div className="col-lg-8">
          <h2>Overview</h2>
          <hr />
          <p>
            At iGEM, Human Practices is about more than just outreach. It's
            about actively considering the societal implications of your
            synthetic biology project and demonstrating how those considerations
            have shaped your work. This page documents our team's Human
            Practices activities and their impact on our project.
          </p>
          <div className="bd-callout bd-callout-info">
            <p>
              For more information, visit the{" "}
              <a href="https://responsibility.igem.org/human-practices/what-is-human-practices">
                Human Practices Hub
              </a>
              .
            </p>
          </div>
          <ul>
            <li>
              You should demonstrate how you have thoughtfully and creatively
              addressed the question: "Is our project responsible and good for
              the world?"
            </li>
            <li>
              Clearly identify the ethical, social, safety, security, and
              sustainability issues relevant to your project.
            </li>
            <li>
              Document all interactions with experts, stakeholders, and the
              public.
            </li>
            <li>
              Explain how the insights gained from your Human Practices
              activities influenced your project's purpose, design, and
              execution.
            </li>
            <li>
              Discuss any ethical dilemmas or challenges encountered during your
              project.
            </li>
            <li>
              Assess the potential social impact of your project, both positive
              and negative.
            </li>
            <li>Consider the perspectives of diverse stakeholders.</li>
          </ul>
        </div>
        <Inspirations inspirationLinkList={links} />
      </div>
    </div>
  );
}