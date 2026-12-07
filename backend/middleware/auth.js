exports.requireAdmin=(req,res,next)=>req.session.user?.role==='admin'?next():res.status(401).json({error:'Administrator login required.'});
exports.requireUser=(req,res,next)=>req.session.user?next():res.status(401).json({error:'Please sign in first.'});
