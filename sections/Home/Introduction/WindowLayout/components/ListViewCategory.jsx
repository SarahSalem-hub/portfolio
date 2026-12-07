import React from "react";

const ListViewCategory = ({ file }) => {
  const getCategoryColor = (category) => {
    switch (category) {
      case "Css":
        return "#b8339545";
      case "Js":
        return "#ffe92778";
      case "Html":
        return "#df655e78";
      default:
        return "gray";
    }
  };

  return (
    <div className="w-full flex justify-start items-center flex-row gap-[10px]">
      {file.category
        ? file.category.map((category, idx) => (
            <div
              style={{ backgroundColor: getCategoryColor(category) }}
              className="w-fit px-[3px] rounded-[5px]"
              key={idx}
            >
              {category}
            </div>
          ))
        : null}
    </div>
  );
};

export default ListViewCategory;
