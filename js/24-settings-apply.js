/* Jib El BAC — تطبيق الإعدادات (vtApply) */

window.vtApply=function(){try{const S=meta.settings;document.body.style.zoom=S.zoom&&S.zoom!=1?S.zoom:'';document.body.classList.toggle('no-fx',S.fx===false);document.documentElement.classList.toggle('narrow',S.wide===false)}catch(e){}};
vtApply();
