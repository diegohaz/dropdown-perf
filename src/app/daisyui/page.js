import "../daisyui.css";

export default function AboutPage() {
  return (
    <>
      daisyUI dropdown
      <br />
      <div className="dropdown">
        <div tabIndex="0" role="button" className="btn m-1">
          Button
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-300 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <a>Item 1</a>
          </li>
          <li>
            <a>Item 2</a>
          </li>
          <li>
            <a>Item 3</a>
          </li>
          <li>
            <a>Item 4</a>
          </li>
        </ul>
      </div>
    </>
  );
}
