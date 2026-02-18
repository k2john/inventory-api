"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`${req.method} ${req.originalUrl} - ${timestamp}`);
    next();
};
exports.logger = logger;
exports.default = exports.logger;
