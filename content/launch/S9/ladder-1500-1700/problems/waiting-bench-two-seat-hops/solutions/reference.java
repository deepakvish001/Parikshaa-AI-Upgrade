import java.io.*;
import java.util.*;

public class Main {
    static long fewestMoves(String s, String t) {
        long total = 0;
        int n = s.length();
        for (int side = 0; side < 2; side++) {
            int j = side;
            for (int i = side; i < n; i += 2) {
                if (s.charAt(i) == '.') continue;
                while (j < n && t.charAt(j) == '.') j += 2;
                if (j >= n || s.charAt(i) != t.charAt(j)) return -1;
                total += Math.abs(i - j) / 2;  // viz: pair
                j += 2;
            }
            while (j < n && t.charAt(j) == '.') j += 2;
            if (j < n) return -1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        System.out.println(fewestMoves(s, t));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
