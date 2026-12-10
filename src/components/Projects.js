import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faArrowUpRightFromSquare,
  faXmark,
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

const ZoomImage = ({ src, alt, className, imgClassName, lazy, onZoom }) => (
  <button
    type="button"
    className={`${style.zoom} ${className}`}
    onClick={() => onZoom({ src, alt })}
    aria-label={alt ? `View larger: ${alt}` : "View larger image"}
  >
    <img
      className={imgClassName}
      src={src}
      alt={alt}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
    />
  </button>
);

ZoomImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string,
  className: PropTypes.string,
  imgClassName: PropTypes.string,
  lazy: PropTypes.bool,
  onZoom: PropTypes.func.isRequired,
};

ZoomImage.defaultProps = {
  alt: "",
  className: "",
  imgClassName: "",
  lazy: false,
};

const Lightbox = ({ image, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  return (
    <dialog
      ref={ref}
      className={style.lightbox}
      onClose={onClose}
      aria-label={image && image.alt ? image.alt : "Enlarged image"}
    >
      {image && (
        <>
          {/* Transparent full-screen button behind the image, so clicking outside the image closes it */}
          <button
            type="button"
            className={style.lightboxBackdrop}
            onClick={onClose}
            aria-label="Close"
            tabIndex={-1}
          />
          <button
            type="button"
            className={style.lightboxClose}
            onClick={onClose}
            aria-label="Close"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
          <img className={style.lightboxImage} src={image.src} alt={image.alt} />
        </>
      )}
    </dialog>
  );
};

Lightbox.propTypes = {
  image: PropTypes.shape({ src: PropTypes.string, alt: PropTypes.string }),
  onClose: PropTypes.func.isRequired,
};

Lightbox.defaultProps = {
  image: null,
};

const ProjectCard = ({ project, id, onZoom }) => {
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
          <ZoomImage
            className={style.thumb}
            src={thumb}
            alt={project.alt}
            onZoom={onZoom}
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
                    <ZoomImage
                      className={style.detailButton}
                      imgClassName={style.detailImage}
                      key={d.src}
                      src={d.src}
                      alt={d.alt}
                      lazy
                      onZoom={onZoom}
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
  onZoom: PropTypes.func.isRequired,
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

const Projects = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <h2 className="sectionTitle" id="projects">
        {data.Projects.title}
      </h2>
      <div className={style.content}>
        <ul className={style.list}>
          {data.Projects.projectList.map((p, i) => (
            <ProjectCard project={p} id={i} key={p.name} onZoom={setLightbox} />
          ))}
        </ul>
      </div>
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
};

export default Projects;
