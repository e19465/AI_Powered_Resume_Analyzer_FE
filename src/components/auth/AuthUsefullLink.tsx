import React from "react";
import { ProgressLink } from "../nprogress/NProgressHandler";
///////////////////////////////////////////////////////////////

type AuthUsefullLinkProps = {
  href: string;
  text: string;
  question: string;
};

///////////////////////////////////////////////////////////////

const AuthUsefullLink = ({ href, text, question }: AuthUsefullLinkProps) => {
  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-1">
      <span className="text-sm text-base-content">{question}</span>
      <ProgressLink href={href} className="text-primary hover:underline">
        {text}
      </ProgressLink>
    </div>
  );
};

export default AuthUsefullLink;
