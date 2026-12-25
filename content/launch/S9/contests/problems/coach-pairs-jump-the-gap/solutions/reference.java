import java.io.*;
import java.util.*;

public class Main {
    // Return the number of good stretches.
    static long countStretches(String s, String t) {
        int n = s.length(), m = t.length(), c = 0, k = 0;
        int[] z = new int[n], y = new int[m];
        for (int i = 0; i < n; i++) if (s.charAt(i) == '0') z[c++] = i;
        for (int i = 0; i < m; i++) if (t.charAt(i) == '0') y[k++] = i;
        long total = 0;
        if (k == 0) {
            int run = 0;
            for (int i = 0; i < n; i++) {
                run = s.charAt(i) == '1' ? run + 1 : 0;
                if (run >= m) total++;
            }
            return total;
        }
        int w = k - 1, found = 0;
        int[] want = new int[w], fail = new int[k], good = new int[n + 1];
        for (int i = 0; i < w; i++) want[i] = (y[i + 1] - y[i]) & 1;
        for (int i = 1, q = 0; i < w; i++) {
            while (q > 0 && want[i] != want[q]) q = fail[q - 1];
            if (want[i] == want[q]) q++;
            fail[i] = q;
        }
        for (int i = 0, q = 0; w > 0 && i + 1 < c; i++) {
            int bit = (z[i + 1] - z[i]) & 1;
            while (q > 0 && (q == w || want[q] != bit)) q = fail[q - 1];
            if (want[q] == bit) q++;
            if (q == w) good[found++] = i - k + 2;
        }
        if (k == 1) for (int j = 0; j < c; j++) good[found++] = j;
        for (int g = 0; g < found; g++) {
            int j = good[g];
            int before = j > 0 ? z[j - 1] : -1;
            int after = j + k < c ? z[j + k] : n;
            int low = Math.max(before + 1, z[j + k - 1] - m + 1);
            int high = Math.min(z[j], after - m);
            int first = low + ((low - z[j] + y[0]) & 1);
            if (first <= high) total += (high - first) / 2 + 1;  // viz: match
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        System.out.println(countStretches(s, t));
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
