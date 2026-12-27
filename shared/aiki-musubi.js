    <section class="am-shell${fieldOnly ? " am-field-only" : ""}">

      <div id="scene">

        <canvas
          id="field"
          role="img"
          aria-label="White and indigo Ki join in rotation; golden Ai descends, joins their circulation, and the threefold field generates golden fruit."
        ></canvas>

        <div id="identity" ${fieldOnly ? "hidden" : ""}>

          <div id="jp" lang="ja">気</div>

          <div id="heading">Ki — Energy</div>

          <p id="meaning">Created potential.</p>

        </div>

        <span id="relay" aria-hidden="true">合</span>

      </div>

      <div class="am-controls" ${controls ? "" : "hidden"}>

        <nav
          class="am-stages"
          aria-label="Aiki Musubi narrative stages"
        >

          ${[
            [0, "気", "Ki"],
            [5, "気結び", "Ki musubi"],
            [11, "合気産び", "Aiki Musubi"],
            [25, "気後援", "Ki Kōen"]
          ].map(([t, jp, en]) => `

            <button
              type="button"
              data-t="${t}"
              aria-pressed="false"
            >
              <b lang="ja">${jp}</b>
              <small>${en}</small>
            </button>

          `).join("")}

        </nav>

        <div class="am-play">