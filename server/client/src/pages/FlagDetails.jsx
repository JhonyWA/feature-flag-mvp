import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAlert } from "../context/AlertContext.jsx";
import { useConfirm } from "../context/ConfirmContext.jsx";
import { useLoading } from "../context/LoadingContext.jsx";
import { listByFlagKeyAPI, deleteFeedbackAPI } from "../API/feedbackAPI.js";
import { getFlegByKeyAPI, deleteFlagAPI,editFlegAPI } from "../API/flegAPI.js";
import FlagInfoSection from "../components/FlagInfoSection.jsx";
import FeedbackSection from "../components/FeedbackSection.jsx";
import { usePrompt } from "../context/PromptContext.jsx";
import FlagUpdatePromptForm from "../components/FlagUpdatePromptForm.jsx";


const PAGE_SIZE = 3;

export default function FlagDetails() {
  const { key } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { prompt } = usePrompt();
  const initialFlag = location.state?.flag;

  const { showAlert } = useAlert();
  const { confirm } = useConfirm();
  const { setLoading } = useLoading();

  const [flag, setFlag] = useState(initialFlag || null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);


  useEffect(() => {
    let isMounted = true;

    async function fetchFlag() {
      try {
        const data = await getFlegByKeyAPI(key);
        if (isMounted) {
          setFlag(data);
        }
      } catch (error) {
        if (!isMounted) return;
        showAlert({
          title: "Error",
          message: `Failed to load flag data: ${error.message}`,
          type: "error",
        });
      }
    }

    fetchFlag();

    return () => {
      isMounted = false;
    };
  }, [key, showAlert]);


  useEffect(() => {
    let isMounted = true;

    async function fetchFeedbacks() {
      try {
        setLoading(true);
        const response = await listByFlagKeyAPI(key, currentPage, PAGE_SIZE);
        if (!isMounted) return;

        setFeedbacks(response.data);
        setTotalPages(response.pagination.totalPages || 0);
      } catch (error) {
        if (!isMounted) return;
        showAlert({
          title: "Error",
          message: error.message || "Failed to load feedbacks.",
          type: "error",
        });
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchFeedbacks();

    return () => {
      isMounted = false;
    };
  }, [key, currentPage, setLoading, showAlert]);


  async function handleEditFlag() {
  const { key: flagKey } = flag;

  const result = await prompt({
    title: "Edit feature flag",
    data: flag,
    render: ({data, close, resolve})=> (<FlagUpdatePromptForm data={data} close={close} resolve={resolve}/>),
  });


  if (!result) return;

  try {
    setLoading(true);

    const response = await editFlegAPI(flagKey, {
      name: result.name,
      description: result.description,
    });

  
    setFlag((prev) => ({
      ...prev,
      ...response,
    }));

    showAlert({
      title: "Success",
      message: "Flag updated successfully.",
      type: "success",
    });
  } catch (error) {
    showAlert({
      title: error.status === 500 ? "Server Error" : "Error",
      message: error.message || "Failed to update flag.",
      type: "error",
    });
  } finally {
    setLoading(false);
  }
}

  function handlePageChange(nextPage) {
    if (nextPage < 1 || (totalPages && nextPage > totalPages)) return;
    setCurrentPage(nextPage);
  }

 function handleToggleEnabled() {
  const currentEnabled = flag.enabled;

  confirm({
    title: currentEnabled ? "Disable this flag?" : "Enable this flag?",
    message: "This may affect real users in production.",
    onConfirm: () => {
      setLoading(true);

      editFlegAPI(flag.key, { enabled: !currentEnabled })
        .then((response) => {
          setFlag((prev) => ({
            ...prev,
            ...response,
          }));

          showAlert({
            title: "Success",
            message: `Flag has been ${currentEnabled ? "disabled" : "enabled"}.`,
            type: "success",
          });
        })
        .catch((error) => {
          showAlert({
            title: error.status === 500 ? "Server Error" : "Error",
            message: error.message || "Failed to update flag status.",
            type: "error",
          });
        })
        .finally(() => {
          setLoading(false);
        });
    },
  });
}


  function handleDeleteFlag() {
    confirm({
      title: "Delete this flag?",
      message:
        "This action cannot be undone. This flag and all its feedback will be removed.",
      onConfirm: async () => {
        try {
          setLoading(true);
          await deleteFlagAPI(key);
          showAlert({
            title: "Flag deleted",
            message: `Flag "${flag.key}" has been deleted.`,
            type: "success",
          });
          navigate("/dashboard");
        } catch (error) {
          showAlert({
            title: error.status === 500 ? "Server Error" : "Error",
            message: error.message || "Failed to delete flag.",
            type: "error",
          });
        } finally {
          setLoading(false);
        }
      },
    });
  }

  function handleDeleteFeedback(feedbackId) {
    confirm({
      title: "Delete this feedback?",
      message: "This feedback will be permanently removed.",
      onConfirm: async () => {
        try {
          setLoading(true);
          await deleteFeedbackAPI(key, feedbackId);
          const isLastItemOnPage = feedbacks.length === 1;
          const nextPage =
            currentPage > 1 && isLastItemOnPage
              ? currentPage - 1
              : currentPage;

          setCurrentPage(nextPage);
          const updatedFlag = await getFlegByKeyAPI(key);
          setFlag(updatedFlag);

          showAlert({
            title: "Feedback deleted",
            message: "The feedback was removed successfully.",
            type: "success",
          });
        } catch (error) {
          showAlert({
            title: "Error",
            message: error.message || "Failed to delete feedback.",
            type: "error",
          });
        } finally {
          setLoading(false);
        }
      },
    });
  }

  if (!flag) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
        <p className="text-sm text-slate-400">
          Loading flag data for key: {key}...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <FlagInfoSection
          flag={flag}
          onToggleEnabled={handleToggleEnabled}
          onDeleteFlag={handleDeleteFlag}
          onEditFlag={handleEditFlag}
        />

        <FeedbackSection
          feedbacks={feedbacks}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onDeleteFeedback={handleDeleteFeedback}
        />
      </div>
    </div>
  );
}
