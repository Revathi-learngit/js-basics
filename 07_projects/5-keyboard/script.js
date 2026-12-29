// 38 32:00

const insert = document.getElementById('insert');

window.addEventListener('keydown', function (e) { //keydown fires when you press a key
  insert.innerHTML =   // Replace the content of "insert" with a new table
  `     
    <div class="color">
      <table>
        <tr>
          <th>Key</th>
          <th>Keycode</th>
          <th>Code</th>
        </tr>
        <tr>
          <td>${e.key === ' ' ? 'Space' : e.key}</td>
          <td>${e.keyCode}</td>
          <td>${e.code}</td>
        </tr>
      </table>
    </div>
  `;
});

/* If you press a
	You see
event.key: the character	a
event.keyCode: an old number code	65
event.code: the physical key	KeyA

The ? : part means "if the key is a space, show the word Space; otherwise show the key" 🚀 */