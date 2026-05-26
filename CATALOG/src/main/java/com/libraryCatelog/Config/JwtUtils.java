package com.libraryCatelog.Config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
@Component
public class JwtUtils {
    private final String secretKey="this-is-my-SecretKey-my-name-is-Bobby1234567890#*";
    private final SecretKey key= Keys.hmacShaKeyFor(secretKey.getBytes());
    private final long EXPIRATIONTIME=1000*60*60;


    public String generateToken(UserDetails userDetails){
        String role=userDetails.getAuthorities().iterator().next().getAuthority();
        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .signWith(key, SignatureAlgorithm.HS256)
                .setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis()+EXPIRATIONTIME)).claim("role",role).compact();

    }
    public String extractUsername(String token){

        return extractClaim(token).getSubject();
    }

    private Claims extractClaim(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key).build()
                .parseClaimsJws(token).getBody();
    }

    public boolean validate(String username, UserDetails userDetails, String token) {
        return username.equals(userDetails.getUsername()) && !isExpired(token);

    }

    private boolean isExpired(String token) {
        return extractClaim(token).getExpiration().before(new Date());
    }
}

