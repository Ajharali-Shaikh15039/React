const heading = React.createElement("div", { id: "parent" },
    [React.createElement("div", { id: "child1" }, 
        [React.createElement('h1', { id: "heading1" }, "its heading1"),
         React.createElement('h1', { id: "heading2" }, "its heading2")]),
    React.createElement("div", { id: "child2" }, 
        [React.createElement('h2', { id: "heading1" }, "its heading1"),
         React.createElement('h2', { id: "heading2" }, "its heading2")])]);


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);