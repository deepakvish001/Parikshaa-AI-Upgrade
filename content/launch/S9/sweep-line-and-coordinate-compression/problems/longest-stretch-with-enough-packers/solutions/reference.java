import java.io.*;
import java.util.*;

public class Main {
    // shifts[i] = {l, r}. Return the longest time with at least k packers.
    static int longestStretch(int[][] shifts, int k) {
        TreeMap<Integer, Integer> change = new TreeMap<>();
        for (int[] s : shifts) {
            change.merge(s[0], 1, Integer::sum);
            change.merge(s[1], -1, Integer::sum);
        }
        int best = 0, inside = 0, start = -1;
        for (Map.Entry<Integer, Integer> e : change.entrySet()) {
            int minute = e.getKey();
            inside += e.getValue();  // viz: move
            if (inside >= k && start < 0) start = minute;
            else if (inside < k && start >= 0) {
                best = Math.max(best, minute - start);
                start = -1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[][] shifts = new int[n][2];
        for (int i = 0; i < n; i++) {
            shifts[i][0] = in.nextInt();
            shifts[i][1] = in.nextInt();
        }
        System.out.println(longestStretch(shifts, k));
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
