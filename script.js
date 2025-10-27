document.addEventListener('DOMContentLoaded', function () {
	const box = document.getElementById('modelbox');

	const inputs = {
		width: document.getElementById('input-width'),
		height: document.getElementById('input-height'),
		padding: document.getElementById('input-padding'),
		margin: document.getElementById('input-margin'),
		border: document.getElementById('input-border')
	};

	const displays = {
		width: document.getElementById('value-width'),
		height: document.getElementById('value-height'),
		padding: document.getElementById('value-padding'),
		margin: document.getElementById('value-margin'),
		border: document.getElementById('value-border')
	};

	const boxSizingSelect = document.getElementById('select-boxsizing');

	function applyAll() {
		// width & height in px
		const w = parseInt(inputs.width.value, 10);
		const h = parseInt(inputs.height.value, 10);
		box.style.width = w + 'px';
		box.style.height = h + 'px';
		displays.width.textContent = w + 'px';
		displays.height.textContent = h + 'px';

		// padding & margin in px
		const p = parseInt(inputs.padding.value, 10);
		const m = parseInt(inputs.margin.value, 10);
		box.style.padding = p + 'px';
		box.style.margin = m + 'px';
		displays.padding.textContent = p + 'px';
		displays.margin.textContent = m + 'px';

		// border width
		const b = parseInt(inputs.border.value, 10);
		if (b > 0) {
			box.style.borderStyle = 'solid';
			box.style.borderWidth = b + 'px';
			// keep same color as CSS default or set one
			if (!box.style.borderColor) box.style.borderColor = '#2b6ea3';
		} else {
			box.style.borderStyle = 'none';
			box.style.borderWidth = '0px';
		}
		displays.border.textContent = b + 'px';

		// box-sizing
		const bs = boxSizingSelect.value;
		box.style.boxSizing = bs;
	}

	// Attach handlers
	Object.values(inputs).forEach(input => {
		input.addEventListener('input', applyAll);
	});
	boxSizingSelect.addEventListener('change', applyAll);

	// Initial apply
	applyAll();
});
