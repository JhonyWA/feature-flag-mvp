import { flagRegisterValidate, flegEditValidate } from './flagValidate.js'
import { createFlegDB, listFlagsWithStatsDB, deletateFlagDB, editFlagDB, getFlagByKeyDB } from './flegDB.js';
import {emitFlagUpdated} from '../socket/socket.js';

const flagController = {
    register: async function (req, res) {
        let { error } = flagRegisterValidate(req.body);
        if (error) { return res.status(400).send(error.message) }
        try {
            const newFlag = await createFlegDB(req.body);
            return res.status(201).json(newFlag);
        } catch (err) {
            if (err.message === "Flag key already exists") {
                return res.status(400).json({ message: err.message });
            }

            console.error("Internal error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    list: async function (req, res) {
        try {
            const flags = await listFlagsWithStatsDB();
            res.status(200).json(flags);
        } catch (err) {
            console.error("Internal error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    delete: async function (req, res) {
        const { key } = req.params;
        try {
            const deletedFlag = await deletateFlagDB(key);
            if (!deletedFlag) {
                return res.status(404).json({ message: "Flag not found" });
            }
            res.status(200).json(deletedFlag);
        } catch (err) {
            console.error("Internal error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    edit: async function (req, res) {
        const { key } = req.params;
        const { error } = flegEditValidate(req.body);
        if (error) {
            return res.status(400).send(error.message);
        }

        try {
            req.body.key_new = req.body.key;

            const updatedFlag = await editFlagDB(key, req.body);
            emitFlagUpdated(updatedFlag.key);
            return res.status(200).json(updatedFlag);
        } catch (err) {
            if (err.message === "Flag not found") {
                return res.status(404).json({ message: "Flag not found" });
            }

            if (err.message === "Flag key already exists") {
                return res.status(400).json({ message: err.message });
            }

            console.error("Internal error (edit):", err);
            return res.status(500).json({ message: "Internal server error" });
        }
    },

    getByKey: async function (req, res, next) {
        const { key } = req.params;

        try {
            const flag = await getFlagByKeyDB(key);

            if (!flag) {
                return res.status(404).json({ message: "Flag not found" });
            }

            req.flag = flag; 
            next();

        } catch (err) {
            console.error("Error in getById middleware:", err);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}

export default flagController;