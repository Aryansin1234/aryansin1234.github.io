import React from "react";
import { Link } from "react-router-dom";

const ServiceStatus: React.FC = () => {
  // Always set status to "operational"
  const status = "operational";

  // Status is always operational, so we can simplify these functions
  const statusColor = "!text-green-500";
  const iconColor = "bg-green-500";

  return (
    <React.Fragment>
      <Link to="#">
        <div className="status p-4 rounded-xl flex flex-row items-center">
          <div className="status-icon w-[2rem] h-[2rem] rounded-3xl relative mr-4">
            <div
              className={`status-icon-inner absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${iconColor} rounded-[inherit]`}
            ></div>
            <div
              className={`status-icon-wave w-[inherit] h-[inherit] rounded-[inherit] ${iconColor} animate-ping`}
            ></div>
          </div>
          <p className={`status-text ${statusColor}`}>Status: {status}</p>
        </div>
      </Link>
    </React.Fragment>
  );
};

export default ServiceStatus;
