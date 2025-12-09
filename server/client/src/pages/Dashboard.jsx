import { useState, useMemo, useEffect, use } from "react";
import {editFlegAPI, getFlegListAPI,createFlegAPI} from '../API/flegAPI';
import SearchBar from "../components/SearchBar";
import FlagCard from "../components/FlagCard";
import { useLoading } from "../context/LoadingContext.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useConfirm } from "../context/ConfirmContext.jsx";
import { usePrompt } from "../context/PromptContext.jsx";
import FlagNewPromptForm from "../components/FlagNewPromptForm.jsx";

export default function Dashboard() {
  const { setLoading } = useLoading();
  const { showAlert } = useAlert();
  const { confirm } = useConfirm();
  const { prompt } = usePrompt();

  const [flags, setFlags] = useState([]);
  const [search, setSearch] = useState("");

  function reloadFlags() {
    setLoading(true)
    getFlegListAPI().then(response=>{
        setFlags(response);
    }).catch(error=>{
      showAlert({title: error.status === 500 ? 'Server Error' : 'Error', message: error.message, type: 'error'});
    }).finally(()=>{
      setLoading(false)
    })
  }

  useEffect(()=>{
    reloadFlags()
  },[])

function handleToggle(key, enabled) {
  confirm({
    title: enabled? "Disable this flag?": "Enable this flag?",
    message: "This may affect real users in production.",
    onConfirm: () => {
      setLoading(true);

      editFlegAPI(key, { enabled: !enabled })
        .then((response) => {
          setFlags((prevFlags) =>
            prevFlags.map((fleg) =>
              fleg.key === key ? { ...fleg, ...response } : fleg
            )
          );
        })
        .catch((error) => {
          showAlert({
            title: error.status === 500 ? "Server Error" : "Error",
            message: error.message,
            type: "error",
          });
        })
        .finally(() => {
          setLoading(false);
        });
    },
  });
}

async function handleCreateNew() {
    const newFlag = {
      key: '',
      name: '',
      description: '',
    }

    const result = await prompt({
      title: "Create New Feature Flag",
      data: newFlag,
      render:({data, close, resolve})=> <FlagNewPromptForm data={data} close={close} resolve={resolve}/>
    })

    if (!result) return;

    createFlegAPI(result)
  .then(() => {
    reloadFlags();
    showAlert({
      title: "Updated!",
      message: `Flag "${result.key}" created successfully.`,
      type: "success",
    });
  })
  .catch((error) => {
    showAlert({
      title: error.status === 500 ? "Server Error" : "Error",
      message: error.message,
      type: "error",
    });
  });
  }


  const filteredFlegs = useMemo(()=>{
    const term = search.trim().toLocaleLowerCase()
    if(!term) return flags;
    return flags.filter((f)=> f.name.trim().toLocaleLowerCase().includes(term) || f.key.trim().toLocaleLowerCase().includes(term))
  },[flags, search])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 text-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-6 md:py-10">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              Feature Flags Dashboard
            </h1>
            <p className="text-sm md:text-base text-slate-400 mt-1">
              Rollout control and real-time feedback.
            </p>
          </div>
          <button
            className="btn btn-primary gap-2"
            onClick={handleCreateNew}
          >
            <span className="text-lg">+</span>
            <span>add flag</span>
          </button>
        </header>

        <section className="mb-6">
          <div className="flex items-center gap-3">
            <SearchBar search={search} setSearch={setSearch} textPlaceholder={'fleg seatch'}/>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredFlegs.length === 0 && (
            <div className="col-span-full text-center text-slate-400 text-sm py-10 border border-dashed border-slate-700 rounded-xl">
              No flags were found with that term.
            </div>
          )}

          {filteredFlegs.map((flag)=>(
            <FlagCard key={flag.id} flag={flag} onToggle={handleToggle}/>
          ))}
        </section>
      </div>
    </div>
  );
}
