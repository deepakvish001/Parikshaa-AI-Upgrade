import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the home of the parcel on shelf i, 1-indexed. Return the plans modulo 1000000007.
    static long countPlans(int n, int[] p) {
        final long MOD = 1000000007L;
        boolean[] seen = new boolean[n + 1];
        int[] copies = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int length = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                length++;
            }
            copies[length]++;  // viz: count
        }
        long answer = 1;
        for (int length = 1; length <= n; length++) {
            long before = 0, now = 1;
            for (int c = 1; c <= copies[length]; c++) {
                long nextValue = (now + (c - 1) * before) % MOD * length % MOD;
                before = now;
                now = nextValue;
            }
            answer = answer * now % MOD;  // viz: mul
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(countPlans(n, p));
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
