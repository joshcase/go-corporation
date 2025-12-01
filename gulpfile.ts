
var gulp = require("gulp");
var ts = require("gulp-typescript");
var tsProject = ts.createProject("tsconfig.json");
const { series } = require('gulp');

function javascript() {
    return tsProject.src().pipe(tsProject()).js.pipe(gulp.dest("dist"));
}

function views() {
    return gulp.src("src/views/**").pipe(gulp.dest("dist/views"));
}

exports.build = series(javascript, views);
    
exports.watch = function() {
    exports.build();
    gulp.watch([`./src/**/*`], exports.build);
};