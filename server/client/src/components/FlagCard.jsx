import { useNavigate } from "react-router-dom";
import formatLocalDateTime from '../utils/formatLocalDateTime.js'

export default function FlagCard({flag, onToggle}){
    const navigate = useNavigate();
    const roundedScore = Math.round(flag.average_rating);

    function handleOpenDetails() {
        navigate(`/flag/${flag.key}`, {
        state: { flag },
        });
    }
    
    return (
        <div className="card bg-slate-900/80 border border-slate-800 shadow-lg hover:shadow-xl transition cursor-pointer"
            onClick={handleOpenDetails}>
            <div className="card-body gap-3">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                        <h2 className="card-title text-base md:text-lg break-words">
                            {flag.name}
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">
                            Key: <span className="font-mono text-slate-300">{flag.key}</span>
                        </p>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer" onClick={(e) => e.stopPropagation()}>
                        <span className="text-xs text-slate-400">
                            {flag.enabled ? "Enabled" : "Disabled"}
                        </span>
                        <input
                            type="checkbox"
                            className="toggle toggle-success"
                            checked={flag.enabled}
                            onChange={()=>{ onToggle(flag.key, flag.enabled)}}
                            />
                    </label>
                </div>

                <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map((star)=>(
                            <span
                                key={star}
                                className={star <= roundedScore ? "text-yellow-400" : "text-slate-600"}
                            >
                                ★
                            </span>
                        ))}
                        <span className="text-xs text-slate-400 ml-1">
                            {flag.average_rating}
                        </span>
                    </div>
                    <span className="badge badge-outline border-slate-700 text-xs">
                        Average feedback
                    </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                    <span>Last updated: {formatLocalDateTime(flag.updated_at)}</span>
                </div>
            </div>
        </div>
    )
}