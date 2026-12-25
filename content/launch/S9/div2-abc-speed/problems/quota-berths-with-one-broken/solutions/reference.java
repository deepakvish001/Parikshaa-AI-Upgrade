import java.io.*;
import java.util.*;

public class Main {
    // Return k berth numbers, or null.
    static long[] pickBerths(long n, long k, long s, long b) {
        long low = b - 1, high = n - b;
        for (long t = Math.max(0, k - low); t <= Math.min(k, high); t++) {
            long a = k - t;
            long least = a * (a + 1) / 2 + t * b + t * (t + 1) / 2;
            long most = a * (b - 1) - a * (a - 1) / 2 + t * n - t * (t - 1) / 2;
            if (least <= s && s <= most) {  // viz: count
                long extra = s - least;
                long[] starts = {b, 0}, sizes = {t, a}, rooms = {high - t, low - a};
                long[] chosen = new long[(int) k];
                int at = 0;
                for (int part = 0; part < 2; part++) {
                    for (long j = sizes[part]; j >= 1; j--) {
                        long lift = Math.min(extra, rooms[part]);
                        extra -= lift;
                        chosen[at++] = starts[part] + j + lift;  // viz: lift
                    }
                }
                Arrays.sort(chosen);
                return chosen;
            }
        }
        return null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), k = in.nextLong(), s = in.nextLong(), b = in.nextLong();
        long[] chosen = pickBerths(n, k, s, b);
        if (chosen == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (long v : chosen) out.append(v).append(' ');
            System.out.println(out.toString().trim());
        }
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
