import { ReactNode } from "react";


type MainLayoutProps = {
    children: ReactNode;
}

// the file itself is the root/base and HAS to be named layout for NextJs Routing
export default function MainLayout({ children }: MainLayoutProps) {
    return (
        <html>
            <body>
                <main>{children}</main>
            </body>
        </html>
    );
};