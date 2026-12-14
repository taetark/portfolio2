// project tabs
document.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){document.querySelectorAll('[data-t]').forEach(function(o){o.setAttribute('aria-pressed',o===b);document.getElementById(o.dataset.t).hidden=o!==b})}});
