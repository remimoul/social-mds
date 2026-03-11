package com.mds.social.service;

import com.mds.social.model.Role;
import com.mds.social.model.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Arrays;
import java.util.List;

@Service
public class IpVerificationService {

    @Value("${app.mds.wifi.ips:127.0.0.1,0:0:0:0:0:0:0:1,192.168.1.1,10.0.0.1}") // Exemples
    private String allowedIpsString;

    public boolean canPost(User user, HttpServletRequest request) {
        if (user.getRole() == Role.VIP || user.getRole() == Role.ADMIN) {
            return true;
        }

        String remoteIp = getClientIp(request);
        List<String> allowedIps = Arrays.asList(allowedIpsString.split(","));
        
        return allowedIps.contains(remoteIp);
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0];
    }
}
