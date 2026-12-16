from datetime import datetime, timezone 
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class AnalysisRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    dataset_name = db.Column(db.String(100), nullable=False)
    count = db.Column(db.Integer, nullable=False)
    mean = db.Column(db.Float, nullable=False)
    median = db.Column(db.Float, nullable=False)
    mode = db.Column(db.Float, nullable=True)
    variance = db.Column(db.Float, nullable=False)
    std = db.Column(db.Float, nullable=False)
    iqr = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    
      # Helper method: Database row ko JSON-ready dictionary mein badalne ke liye
    def to_dict(self):
        return{
            "id": self.id,
            "dataset_name": self.dataset_name,
            "count": self.count,
            "mean": self.mean,
            "median": self.median,
            "mode": self.mode,
            "variance": self.variance,
            "std": self.std,
            "iqr": self.iqr,
            "created_at": self.created_at.strftime("%Y-%m-%d %H:%M")
        }
    