"use client";

import { motion } from "framer-motion";
import { Trash2, Eye } from "lucide-react";
import { formatDateString } from "@/utils/shared";
import Image from "next/image";
import { ProgressLink } from "../../nprogress/NProgressHandler";
import { startTransition, useState } from "react";
import Modal from "../../shared/Modal";
import CustomButton from "@/components/shared/CustomButton";
import resumeAnalyzerService from "@/services/ResumeAnalyzerService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
///////////////////////////////////////////////////////////////

type Analysis = {
  title: string;
  analysis_uuid: string;
  resume_count: number;
  avg_score: number;
  date: string;
};

interface AnalysisDashboardCardProps {
  title?: string;
  date: string;
  score?: number;
  analysis_uuid: string;
  setGroupedResults: React.Dispatch<React.SetStateAction<Analysis[]>>;
  showOptimisticResults: (analysisUuid: string) => void;
}
///////////////////////////////////////////////////////////////

const AnalysisDashboardCard: React.FC<AnalysisDashboardCardProps> = ({
  title = "Untitled",
  date,
  score,
  analysis_uuid,
  setGroupedResults,
  showOptimisticResults,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analysisToDelete, setAnalysisToDelete] = useState<string | null>(null);
  const { handleError } = useResponseHandler();

  const handleDelete = () => {
    if (!analysisToDelete) {
      return;
    }

    // immediately close the modal for optimistic results
    setIsModalOpen(false);

    startTransition(async () => {
      try {
        // show optimistic results
        showOptimisticResults(analysisToDelete);

        // API call for actual response
        await resumeAnalyzerService.deleteAnalyzerGroupByGroupId(
          analysisToDelete
        );

        // If API call success, then remove actually
        setGroupedResults((prev) => {
          return prev?.filter(
            (analysis) => analysis.analysis_uuid !== analysisToDelete
          );
        });
      } catch (error: any) {
        handleError(error?.response?.data, "Failed to delete analysis");
      }
    });
  };

  const handleOpenModal = (analysis: string): void => {
    setAnalysisToDelete(analysis);
    setIsModalOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ y: -5 }}
        className="card bg-base-100 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-primary/20"
      >
        <div className="relative group">
          {/* Image with skeleton loader */}
          <div className="aspect-video relative rounded-t-xl overflow-hidden">
            <Image
              src="/logo.png"
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Delete button - only shows on hover */}
          <CustomButton
            text=""
            className="absolute top-2 right-2 p-2 bg-error/20 text-error rounded-full hover:bg-error/30 cursor-pointer z-10 transition"
            onClick={() => handleOpenModal(analysis_uuid)}
            icon={<Trash2 size={20} />}
          />
        </div>

        <div className="card-body p-4">
          {/* Title and View button container */}
          <div className="flex items-center justify-between mb-2">
            <h3
              className="card-title text-sm text-primary font-semibold"
              title={title}
            >
              {(() => {
                const words = title.split(" ");
                if (words.length <= 1) return words[0];
                const firstWord = words[0];
                const secondWord = words[1];
                const halfSecondWord = secondWord.slice(
                  0,
                  Math.floor(secondWord.length / 2)
                );
                return `${firstWord} ${halfSecondWord}...`;
              })()}
            </h3>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <ProgressLink
                href={`/dashboard/analyses/${analysis_uuid}`}
                className="flex items-center gap-1"
              >
                <Eye size={16} />
                <span className="text-sm font-semibold">view</span>
              </ProgressLink>
            </motion.div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">{formatDateString(date)}</span>

            {score && (
              <div className="badge badge-primary bg-primary/5 text-primary">
                Score: {score}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Delete Analysis Modal */}
      <Modal
        isModelOpen={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        dialogQuestion="Are you sure you want to delete this analysis?"
        dialogText="This action cannot be undone. All the data associated with this analysis will be lost permanently."
        handleAccept={handleDelete}
        Icon={Trash2}
        loadingText="Deleting..."
        notLoadingText="Delete"
        isLoading={false}
      />
    </>
  );
};

export default AnalysisDashboardCard;
