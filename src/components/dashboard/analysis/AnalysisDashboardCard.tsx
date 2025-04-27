"use client";

import { motion } from "framer-motion";
import { Trash2, Eye } from "lucide-react";
import { formatDateString } from "@/helpers/shared";
import Image from "next/image";
import { ProgressLink } from "../../nprogress/NProgressHandler";
import { useState } from "react";
import Modal from "../../shared/Modal";
///////////////////////////////////////////////////////////////

interface AnalysisDashboardCardProps {
  title?: string;
  date: string;
  score?: number;
  analysis_uuid: string;
}
///////////////////////////////////////////////////////////////

const AnalysisDashboardCard: React.FC<AnalysisDashboardCardProps> = ({
  title = "Untitled",
  date,
  score,
  analysis_uuid,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = async () => {
    //TODO: Implement delete functionality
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
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600 cursor-pointer"
            data-tip="Delete"
          >
            <Trash2 size={20} />
          </motion.button>
        </div>

        <div className="card-body p-4">
          {/* Title and View button container */}
          <div className="flex items-center justify-between mb-2">
            <h3 className="card-title text-lg font-semibold truncate">
              {title}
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
      {isModalOpen && (
        <Modal
          isModelOpen={isModalOpen}
          handleClose={() => setIsModalOpen(false)}
          dialogQuestion="Are you sure you want to delete this analysis?"
          dialogText="This action cannot be undone. All the data associated with this analysis will be lost permanently."
          handleAccept={handleDelete}
          Icon={Trash2}
          loadingText="Deleting..."
          notLoadingText="Delete"
          isLoading={isDeleting}
        />
      )}
    </>
  );
};

export default AnalysisDashboardCard;
