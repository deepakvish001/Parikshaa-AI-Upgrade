import java.io.*;
import java.util.*;

public class Main {
    // parcels[i] = {l, r}, queries[j] = {a, b}. Return the answers.
    static int[] freeSlots(int[][] parcels, int[][] queries) {
        Arrays.sort(parcels, (x, y) -> Integer.compare(x[0], y[0]));
        int n = parcels.length, size = 0, total = 0;
        int[] starts = new int[n], ends = new int[n], before = new int[n];
        for (int[] p : parcels) {
            int l = p[0], r = p[1];
            if (size > 0 && l <= ends[size - 1] + 1) {
                total += Math.max(0, r - ends[size - 1]);
                ends[size - 1] = Math.max(ends[size - 1], r);  // viz: merge
            } else {
                starts[size] = l;
                ends[size] = r;
                before[size++] = total;
                total += r - l + 1;
            }
        }
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int a = queries[j][0], b = queries[j][1];
            answers[j] = b - a + 1 - (covered(b, starts, ends, before, size) - covered(a - 1, starts, ends, before, size));  // viz: ask
        }
        return answers;
    }

    static int covered(int x, int[] starts, int[] ends, int[] before, int size) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        int i = lo - 1;
        return i < 0 ? 0 : before[i] + Math.min(x, ends[i]) - starts[i] + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[][] parcels = new int[n][2];
        int[][] queries = new int[q][2];
        for (int i = 0; i < n; i++) {
            parcels[i][0] = in.nextInt();
            parcels[i][1] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : freeSlots(parcels, queries)) out.append(x).append('\n');
        System.out.print(out);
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
