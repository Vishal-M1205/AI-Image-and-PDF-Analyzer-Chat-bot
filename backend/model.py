from config import db

class Login(db.Model):
    id = db.Column(db.Integer,primary_key=True)
    name = db.Column(db.String(50),nullable = True)
    username = db.Column(db.String(50),nullable = True)
    password = db.Column(db.String(50),nullable=True)    
    def to_json(self):
        return {
            "id" : self.id,
            "name" : self.name,
            "username" : self.username,
            "password" : self.password
        }

class ComplianceRule(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    standard = db.Column(db.String(100))
    article = db.Column(db.String(50))
    requirement = db.Column(db.Text)
    keywords = db.Column(db.Text)
    recommendation = db.Column(db.Text)