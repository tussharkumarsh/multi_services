/* The home page view: a train crossing a viaduct in front of an Indian skyline.
   Colours come from the time of day in India; see SkyClock and the [data-sky] rules. */
const Coach = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <rect width="176" height="46" rx="5" fill="#fff" />
    <path d="M0 27h176v14a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5z" fill="#2a36a5" />
    <path d="M12 9h20v13H12zM42 9h20v13H42zM72 9h20v13H72zM102 9h20v13h-20zM132 9h20v13h-20z" className="lamp" />
  </g>
);

/** Five coaches, 912 wide and 46 high. */
export const Train = () => (
  <>
    <Coach x={0} /><Coach x={181} /><Coach x={362} /><Coach x={543} />
    <g transform="translate(724 0)">
      <path d="M0 5a5 5 0 0 1 5-5h112c38 0 62 20 74 38 4 6-1 8-8 8H5a5 5 0 0 1-5-5z" fill="#fff" />
      <path d="M0 27h181c4 4 8 8 10 11 4 6-1 8-8 8H5a5 5 0 0 1-5-5z" fill="#2a36a5" />
      <path d="M118 7c22 1 38 8 50 17h-42a8 8 0 0 1-8-8z" className="lamp" />
      <path d="M12 9h20v13H12zM42 9h20v13H42zM72 9h20v13H72z" className="lamp" />
    </g>
  </>
);

export function Scene() {
  return (
    <svg className="scene" viewBox="0 0 1600 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="arch" width="100" height="110" patternUnits="userSpaceOnUse" y="350">
          <path className="front" d="M0 0h100v110H84V60a34 34 0 0 0-68 0v50H0z" />
        </pattern>
      </defs>
      <g className="sun">
        <circle className="halo" cx="1180" cy="130" r="92" />
        <circle className="orb" cx="1180" cy="130" r="58" />
      </g>
      <g fill="#fff">
        <path className="cloud c1" d="M40 96a26 26 0 0 1 6-51 40 40 0 0 1 76-6 30 30 0 0 1 12 57z" />
        <path className="cloud c2" d="M30 74a20 20 0 0 1 4-40 32 32 0 0 1 61-4 24 24 0 0 1 9 44z" />
        <path className="cloud c3" d="M40 96a26 26 0 0 1 6-51 40 40 0 0 1 76-6 30 30 0 0 1 12 57z" />
      </g>
      <g className="birds" fill="none" strokeWidth="4" strokeLinecap="round">
        <path d="M0 10q10-12 18 0q8-12 18 0M48 34q8-10 15 0q7-10 15 0M62 0q8-10 15 0q7-10 15 0" />
      </g>
      <path className="far" d="M0 300c120-60 210-70 330-20s190 10 300-40 230-30 330 20 200 20 300-20 210-30 340 30v190H0z" />
      <g className="mid">
        {/* towers */}
        <path d="M60 230h54v230H60zM124 180h46v280h-46zM180 256h64v204h-64zM1330 190h50v270h-50zM1390 240h66v220h-66zM1466 160h44v300h-44zM1520 224h60v236h-60z" />
        {/* temple */}
        <path d="M330 460V300c6-50 20-86 40-116l4-22 4 22c20 30 34 66 40 116v160zM418 460V330c4-26 12-44 24-60 12 16 20 34 24 60v130zM282 460V330c4-26 12-44 24-60 12 16 20 34 24 60v130z" />
        {/* domed monument with minarets */}
        <path d="M700 460V318h40c-22-40 4-72 40-88 8-4 10-10 12-22 2 12 4 18 12 22 36 16 62 48 40 88h40v142zM640 460V232l-6-6c0-12 6-18 14-26 8 8 14 14 14 26l-6 6v228zM928 460V232l-6-6c0-12 6-18 14-26 8 8 14 14 14 26l-6 6v228z" />
        {/* gateway */}
        <path d="M1060 460V262h-8v-16h12v-14h132v14h12v16h-8v198h-34V340c0-24-14-38-36-38s-36 14-36 38v120z" />
      </g>
      <g className="train"><Train /></g>
      <path className="front" d="M0 340h1600v12H0z" />
      <rect y="350" width="1600" height="110" fill="url(#arch)" />
    </svg>
  );
}

/** Runs before the first paint so the sky never flashes from one colour to another. */
export const skyScript = `(function(){var d=document.documentElement,h=(new Date().getUTCHours()+5.5+new Date().getUTCMinutes()/60)%24;d.dataset.sky=h>=5&&h<11?"morning":h>=11&&h<16.5?"day":"evening";try{if(localStorage.getItem("motion")==="off")d.dataset.motion="off"}catch(e){}})()`;
