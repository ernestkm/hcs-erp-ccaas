import { ImgHTMLAttributes } from "react";

export default function ApplicationLogo(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/hcs-mark.png"
            alt="Hosted Cloud Services"
            {...props}
        />
    );
}
