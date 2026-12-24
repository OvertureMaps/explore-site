import PropTypes from "prop-types";
import Tooltip from "@mui/material/Tooltip";
import "./SourcesRow.css";

// Display order for SourceItem fields; fields without a value are hidden.
const SOURCE_FIELDS = [
  "dataset",
  "record_id",
  "update_time",
  "property",
  "between",
  "confidence",
  "license",
  "provider",
  "resource",
  "version",
];

const hasValue = (value) =>
  value != null &&
  value !== "" &&
  !(Array.isArray(value) && value.length === 0);

const formatValue = (value) =>
  Array.isArray(value) ? value.join(", ") : String(value);

function SourcesRow({ entity, mode, tips }) {
  const sources = JSON.parse(entity["sources"]);

  const getSourceLink = (source) => {
    try {
      switch (source.dataset) {
        case "meta":
          return `https://facebook.com/${source.record_id}`;
        case "OpenStreetMap": {
          if (!source.record_id) return null;
          const match = source.record_id.match(/^([nwr])(\d+)(@\d+)?$/i);
          if (!match) return null;

          const typeMap = {
            n: "node",
            w: "way",
            r: "relation",
          };

          const type = typeMap[match[1].toLowerCase()];
          const id = match[2];

          return `https://www.openstreetmap.org/${type}/${id}`;
        }
        default:
          return null;
      }
    } catch (error) {
      console.error("Error generating source link:", error);
      return null;
    }
  };

  return (
    <div className="panel-row sources">
      <div>
        <Tooltip title={tips.source} placement="top" arrow>
          <strong style={{ cursor: "help" }}>sources: </strong>
        </Tooltip>
        <div className="sources-content">
          {sources.map((source, index) => {
            const url = getSourceLink(source);
            return (
              <div key={index}>
                {SOURCE_FIELDS.filter((field) => hasValue(source[field])).map(
                  (field) => (
                    <div key={field}>
                      <strong>{field}: </strong>
                      {field === "record_id" && url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {source.record_id}
                        </a>
                      ) : (
                        formatValue(source[field])
                      )}
                    </div>
                  ),
                )}
                {index < sources.length - 1 && (
                  <hr className="source-divider" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

SourcesRow.propTypes = {
  entity: PropTypes.object.isRequired,
  mode: PropTypes.string.isRequired,
  tips: PropTypes.object.isRequired,
};

export default SourcesRow;
