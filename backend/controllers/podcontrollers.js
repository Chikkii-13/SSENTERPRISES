
const db = require("../config/firebase");

// 1. ADD NEW POD
const addPOD = async (req, res) => {
    try {
        const {
            podNumber,
            customerName,
            senderName,
            receiverName,
            origin,
            destination,
            bookingDate,
            remarks
        } = req.body;

        if (!podNumber || !customerName) {
            return res.status(400).json({
                message: "POD Number and Customer Name are required"
            });
        }

        const existing = await db.collection("pods")
            .where("podNumber", "==", podNumber)
            .limit(1)
            .get();

        if (!existing.empty) {
            return res.status(409).json({
                message: "POD Number already exists"
            });
        }

        const newPOD = {
            podNumber,
            customerName,
            senderName: senderName || "",
            receiverName: receiverName || "",
            origin: origin || "",
            destination: destination || "",
            bookingDate: bookingDate || "",
            status: "Booked",
            remarks: remarks || "",
            createdAt: new Date().toISOString()
        };

        await db.collection("pods").add(newPOD);

        res.status(201).json({
            message: "POD added successfully",
            data: newPOD
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 2. GET ALL PODS
const getAllPODs = async (req, res) => {
    try {
        const snapshot = await db.collection("pods").get();

        const pods = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        res.json(pods);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. SEARCH POD
const searchPOD = async (req, res) => {
    try {
        const podNumber = req.params.podNumber;

        const snapshot = await db.collection("pods")
            .where("podNumber", "==", podNumber)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).json({
                message: "POD not found"
            });
        }

        const doc = snapshot.docs[0];

        res.json({
            id: doc.id,
            ...doc.data()
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. UPDATE POD STATUS
const updatePOD = async (req, res) => {
    try {
        const podNumber = req.params.podNumber;

        const snapshot = await db.collection("pods")
            .where("podNumber", "==", podNumber)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).json({
                message: "POD not found"
            });
        }

        await snapshot.docs[0].ref.update({
            status: req.body.status,
            updatedAt: new Date().toISOString()
        });

        res.json({
            message: "POD status updated successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 5. DELETE POD
const deletePOD = async (req, res) => {
    try {
        const podNumber = req.params.podNumber;

        const snapshot = await db.collection("pods")
            .where("podNumber", "==", podNumber)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(404).json({
                message: "POD not found"
            });
        }

        await snapshot.docs[0].ref.delete();

        res.json({
            message: "POD deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addPOD,
    getAllPODs,
    searchPOD,
    updatePOD,
    deletePOD
};
