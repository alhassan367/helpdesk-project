export const checkOwnership = (model, foreignKey = "userId") => {
  return async (req, res, next) => {
    try {
      const record = await model.findOne({ where: { id: req.params.id } });

      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }

      // Only owner or admin can proceed
      if (record[foreignKey] !== req.user.id && req.user.role !== "admin") {
        return res.status(403).json({ message: "Unauthorized" });
      }

      // Attach record to request if you want to use it in controller
      req.record = record;

      next();
    } catch (error) {
      console.error("Ownership check error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
};