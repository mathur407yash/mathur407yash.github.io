import React from "react";
import info from "./activity.json";
export default function Activity() {
  return (
    <article>
      <h3>Public GitHub activity</h3>
      <p>
        {info.repositories} public repositories · {info.followers} followers ·{" "}
        {info.stars} repository stars
      </p>
      <p>Repositories by primary language: {info.languages.join(" · ")}.</p>
      <small>Snapshot · {info.updated} UTC</small>
    </article>
  );
}
