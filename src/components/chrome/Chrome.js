import React from "react";
import PropTypes from "prop-types";
import reactCSS from "reactcss";
import merge from "lodash/merge";
import { ColorWrap, Saturation, Hue, Alpha, Checkboard } from "../common";
import ChromeFields from "./ChromeFields";
import ChromePointer from "./ChromePointer";
import ChromePointerCircle from "./ChromePointerCircle";

export const Chrome = ({
  width,
  onChange,
  disableAlpha,
  rgb,
  hsl,
  hsv,
  hex,
  renderers,
  styles: passedStyles = {},
  className = "",
  defaultView,
}) => {
  const styles = reactCSS(
    merge(
      {
        default: {
          picker: {
            width,
          },
          saturation: {
            width: "100%",
            paddingBottom: "55%",
            position: "relative",
            overflow: "hidden",
          },
          Saturation: {},
          body: {
            padding: "16px 16px 12px",
          },
          controls: {
            display: "flex",
          },
          color: {
            width: "32px",
          },
          swatch: {
            marginTop: "6px",
            width: "16px",
            height: "16px",
            position: "relative",
            overflow: "hidden",
          },
          active: {
            absolute: "0px 0px 0px 0px",
            background: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${rgb.a})`,
            zIndex: "2",
          },
          toggles: {
            flex: "1",
          },
          hue: {
            height: "10px",
            position: "relative",
            marginBottom: "8px",
          },
          Hue: {},
          alpha: {
            height: "10px",
            position: "relative",
          },
          Alpha: {},
        },
        disableAlpha: {
          color: {
            width: "22px",
          },
          alpha: {
            display: "none",
          },
          hue: {
            marginBottom: "0px",
          },
          swatch: {
            width: "10px",
            height: "10px",
            marginTop: "0px",
          },
        },
      },
      passedStyles
    ),
    { disableAlpha }
  );

  return (
    <div style={styles.picker} className={`chrome-picker ${className}`}>
      <div style={styles.saturation} className="saturation">
        <Saturation
          style={styles.Saturation}
          hsl={hsl}
          hsv={hsv}
          pointer={ChromePointerCircle}
          onChange={onChange}
        />
      </div>
      <div style={styles.body} className="body">
        <div style={styles.controls} className="controls flexbox-fix">
          <div style={styles.color} className="color">
            <div style={styles.swatch} className="swatch">
              <div style={styles.active} className="active" />
              <Checkboard renderers={renderers} />
            </div>
          </div>
          <div style={styles.toggles} className="toggles">
            <div style={styles.hue} className="hue hue-horizontal">
              <Hue
                style={styles.Hue}
                hsl={hsl}
                pointer={ChromePointer}
                onChange={onChange}
              />
            </div>
            <div style={styles.alpha} className="alpha">
              <Alpha
                style={styles.Alpha}
                rgb={rgb}
                hsl={hsl}
                pointer={ChromePointer}
                renderers={renderers}
                onChange={onChange}
              />
            </div>
          </div>
        </div>
        <ChromeFields
          rgb={rgb}
          hsl={hsl}
          hex={hex}
          view={defaultView}
          onChange={onChange}
          disableAlpha={disableAlpha}
        />
      </div>
    </div>
  );
};

Chrome.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  disableAlpha: PropTypes.bool,
  styles: PropTypes.object,
  defaultView: PropTypes.oneOf(["hex", "rgb", "hsl"]),
};

Chrome.defaultProps = {
  width: 225,
  disableAlpha: false,
  styles: {},
};

export default ColorWrap(Chrome);
