import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { History, Sparkles } from "lucide-react";
import InputForm from "./components/InputForm";
import LoadingState from "./components/LoadingState";
import BrandResult from "./components/BrandResult";
import PastBrands from "./components/PastBrands";
import { useBrandGenerate } from "./hooks/useBrandGenerate";
import { usePastBrands } from "./hooks/usePastBrands";

const emptyForm = {
  businessName: "",
  industry: "",
  targetAudience: "",
  keyword1: "",
  keyword2: "",
  keyword3: ""
};

function mapInputsToForm(inputs) {
  return {
    businessName: inputs.businessName || "",
    industry: inputs.industry || "",
    targetAudience: inputs.targetAudience || "",
    keyword1: inputs.keywords?.[0] || "",
    keyword2: inputs.keywords?.[1] || "",
    keyword3: inputs.keywords?.[2] || ""
  };
}

export default function App() {
  const [formValues, setFormValues] = useState(emptyForm);
  const [activeBrand, setActiveBrand] = useState(null);
  const [isPastBrandsOpen, setIsPastBrandsOpen] = useState(false);
  const [view, setView] = useState("form");

  const {
    result,
    loading: generating,
    error: generateError,
    generate,
    reset
  } = useBrandGenerate();

  const {
    brands,
    loading: loadingBrands,
    error: brandsError,
    deletingId,
    fetchBrands,
    deleteBrand
  } = usePastBrands();

  useEffect(() => {
    if (result) {
      setActiveBrand(result);
      setView("result");
    }
  }, [result]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      businessName: formValues.businessName.trim(),
      industry: formValues.industry.trim(),
      targetAudience: formValues.targetAudience.trim(),
      keywords: [formValues.keyword1, formValues.keyword2, formValues.keyword3]
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    };

    const createdBrand = await generate(payload);

    if (createdBrand) {
      setActiveBrand(createdBrand);
      setView("result");
      setIsPastBrandsOpen(false);
      await fetchBrands();
    }
  };

  const handleSelectBrand = (brand) => {
    setActiveBrand(brand);
    setFormValues(mapInputsToForm(brand));
    setView("result");
    setIsPastBrandsOpen(false);
  };

  const handleDeleteBrand = async (id) => {
    const targetBrand = brands.find((brand) => brand.id === id);
    const confirmed = window.confirm(
      `Delete "${targetBrand?.businessName || "this brand"}" from your saved archive?`
    );

    if (!confirmed) {
      return;
    }

    const wasActive = activeBrand?.id === id;
    const nextBrand = brands.find((brand) => brand.id !== id);
    const deleted = await deleteBrand(id);

    if (deleted && wasActive) {
      if (result?.id === id) {
        reset();
      }

      if (nextBrand) {
        setActiveBrand(nextBrand);
        setFormValues(mapInputsToForm(nextBrand));
        setView("result");
      } else {
        setActiveBrand(null);
        setView("form");
      }
    }
  };

  const handleNewBrief = () => {
    setActiveBrand(null);
    setFormValues(emptyForm);
    setView("form");
    reset();
  };

  const currentScene = generating ? "loading" : view === "result" && activeBrand ? "result" : "form";

  return (
    <div className="app-root">
      <div className="app-shell">
        <header className="topbar brutalist-card accent-purple">
          <div className="topbar-left">
            <div className="brand-lockup">
              <div className="logo-tile">BF</div>
              <div className="logo-copy">
                <strong>BrandForge AI</strong>
                <span>AI Brand Identity Generator</span>
              </div>
            </div>
          </div>

          <div className="topbar-right">
            <div className="status-pill brutalist-card accent-green">
              <Sparkles size={15} />
              {loadingBrands ? "Syncing archive..." : `${brands.length} saved brands`}
            </div>

            <button
              type="button"
              className="topbar-toggle brutalist-btn ghost"
              onClick={() => setIsPastBrandsOpen((current) => !current)}
            >
              <History size={18} />
              Past Brands
            </button>
          </div>
        </header>

        <PastBrands
          isOpen={isPastBrandsOpen}
          onClose={() => setIsPastBrandsOpen(false)}
          brands={brands}
          activeBrandId={activeBrand?.id}
          loading={loadingBrands}
          error={brandsError}
          onSelectBrand={handleSelectBrand}
          onDeleteBrand={handleDeleteBrand}
          deletingId={deletingId}
        />

        <main className="view-stage">
          <AnimatePresence mode="wait">
            {currentScene === "form" ? (
              <motion.div
                key="form-view"
                className="view-motion"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -22 }}
                transition={{ duration: 0.28 }}
              >
                <InputForm
                  formValues={formValues}
                  onChange={handleChange}
                  onSubmit={handleSubmit}
                  loading={generating}
                  error={generateError}
                />
              </motion.div>
            ) : null}

            {currentScene === "loading" ? (
              <motion.div
                key="loading-view"
                className="view-motion"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <LoadingState />
              </motion.div>
            ) : null}

            {currentScene === "result" && activeBrand ? (
              <motion.div
                key={`result-view-${activeBrand.id || activeBrand.businessName}`}
                className="view-motion"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -22 }}
                transition={{ duration: 0.28 }}
              >
                <BrandResult brand={activeBrand} onBackToForm={handleNewBrief} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
