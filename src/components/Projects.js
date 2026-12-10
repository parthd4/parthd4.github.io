import React, { useState } from "react";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";

import * as style from "../styles/components/Projects.module.css";
import TagList from "./TagList";
import data from "../data/data.json";

const imageUrl = (name) => {
  const file = (name || "").split("/").pop().trim();
  return file ? `/projects/${file}` : null;
};

const splitList = (text) =>
  (text || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

const splitParagraphs = (text) =>
  (text || "")
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);

const ProjectCard = ({ project, id }) => {
  const [open, setOpen] = useState(false);
  const panelId = `project-panel-${id}`;

  const paragraphs = splitParagraphs(project.details);
  const tech = splitList(project.tech);
  const detailImages = (project.images || [])
    .map(({ img, alt }) => ({ src: imageUrl(img), alt }))
    .filter((d) => d.src);
  const hasMore = paragraphs.length > 0 || tech.length > 0 || detailImages.length > 0;
  const thumb = imageUrl(project.image);

  return (
    <li className={open ? `${style.card} ${style.cardOpen}` : style.card}>
      <div className={style.header}>
        {thumb && (
          <img
            className={style.thumb}
            src={thumb}
            alt={project.alt || ""}
            decoding="async"
          />
        )}
        <div className={style.body}>
          <div className={style.summary}>
            <p className={style.name}>{project.name}</p>
            <div
              className={style.description}
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
          </div>
          <div className={style.actions}>
            {hasMore && (
              <button
                type="button"
                className={style.toggle}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(!open)}
              >
                {open ? "Less info" : "More info"}{" "}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  size="xs"
                  className={open ? style.chevronOpen : style.chevron}
                />
              </button>
            )}
            <a
              className={style.visit}
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              Visit site{" "}
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
            </a>
          </div>
        </div>
      </div>
      {hasMore && (
        <div
          id={panelId}
          className={open ? style.panelOpen : style.panel}
          aria-hidden={!open}
        >
          <div className={style.panelInner}>
            <div className={style.details}>
              {paragraphs.map((p) => (
                <p key={p} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              {tech.length > 0 && (
                <TagList items={tech} className={style.tech} />
              )}
              {detailImages.length > 0 && (
                <div className={style.images}>
                  {detailImages.map((d) => (
                    <img
                      className={style.detailImage}
                      key={d.src}
                      src={d.src}
                      alt={d.alt || ""}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

ProjectCard.propTypes = {
  id: PropTypes.number.isRequired,
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    url: PropTypes.string.isRequired,
    image: PropTypes.string,
    alt: PropTypes.string,
    tech: PropTypes.string,
    details: PropTypes.string,
    images: PropTypes.arrayOf(
      PropTypes.shape({ img: PropTypes.string, alt: PropTypes.string })
    ),
  }).isRequired,
};

const Projects = () => (
  <>
    <h2 className="sectionTitle" id="projects">
      {data.Projects.title}
    </h2>
    <div className={style.content}>
      <ul className={style.list}>
        {data.Projects.projectList.map((p, i) => (
          <ProjectCard project={p} id={i} key={p.name} />
        ))}
      </ul>
    </div>
  </>
);

export default Projects;
