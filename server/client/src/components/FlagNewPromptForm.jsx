export default function FlagNewPromptForm({ data, close, resolve }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <label className="text-sm text-slate-300">Key</label>
        <input
          className="input input-bordered w-full bg-slate-800 border-slate-600 text-sm"
          defaultValue={data.key}
          onChange={(e) => (data.key = e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm text-slate-300">Name</label>
        <input
          className="input input-bordered w-full bg-slate-800 border-slate-600 text-sm"
          defaultValue={data.name}
          onChange={(e) => (data.name = e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm text-slate-300">Description</label>
        <textarea
          className="textarea textarea-bordered w-full bg-slate-800 border-slate-600 text-sm"
          defaultValue={data.description}
          onChange={(e) => (data.description = e.target.value)}
        />
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button className="btn btn-ghost btn-sm" onClick={close}>
          Cancel
        </button>

        <button
          className="btn btn-primary btn-sm"
          onClick={() => resolve(data)} // devolve objeto completo atualizado
        >
          Save
        </button>
      </div>
    </div>
  );
}
