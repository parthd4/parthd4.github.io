import React from "react";
import PropTypes from "prop-types";

import * as style from "../styles/components/TagList.module.css";

const TagList = ({ items, className }) => (
  <div className={className ? `${style.tags} ${className}` : style.tags}>
    {items.map((item) => (
      <span key={item} className={style.tag}>
        {item}
      </span>
    ))}
  </div>
);

TagList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  className: PropTypes.string,
};

TagList.defaultProps = {
  className: "",
};

export default TagList;
